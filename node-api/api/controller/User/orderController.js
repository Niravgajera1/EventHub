const Stripe = require("stripe")
const stripe = Stripe(process.env.SECRET_KEY);
const Event = require("../../model/eventModel");
const Ticket = require("../../model/ticketModel");
const Order = require("../../model/order");

exports.createCheckoutSession = async (req, res) => {
    const { tickets, successUrl, cancelUrl, userEmail } = req.body;

    try {
        // Fetch tickets + events
        const ticketIds = tickets.map((t) => t.ticketId);

        const dbTickets = await Ticket.findAll({
            where: { id: ticketIds },
            include: [
                {
                    model: Event,
                    as: "eventTickets",
                    attributes: ["id", "title", "address", "coverImage"],
                },
            ],
        });

        if (!dbTickets || dbTickets.length === 0) {
            return res.status(404).json({ status: "error", message: "Tickets not found" });
        }

        // Build line_items
        const line_items = tickets.map((inputTicket) => {
            const ticket = dbTickets.find((t) => t.id === inputTicket.ticketId);
            if (!ticket) throw new Error(`Ticket ID ${inputTicket.ticketId} not found`);

            const imageUrl = ticket.eventTickets.coverImage
                ? `${process.env.SITE_URL}${process.env.EVENTS}${ticket.eventTickets.coverImage}`
                : null;

            return {
                price_data: {
                    currency: "inr",
                    product_data: {
                        name: `${ticket.type} - ${ticket.eventTickets.title}`,
                        images: imageUrl ? [imageUrl] : [],
                        metadata: {
                            user_id: req.user.id,
                            ticket_id: ticket.id,
                            ticket_type: ticket.type,
                            event_id: ticket.eventTickets.id,
                        },
                    },
                    unit_amount: ticket.price * 100, // paise
                },
                quantity: inputTicket.quantity,
            };
        });

        // Calculate total in paise
        const totalAmount = line_items.reduce(
            (sum, item) => sum + item.price_data.unit_amount * item.quantity,
            0
        );

        // Create Checkout Session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items,
            mode: "payment",
            customer_email: userEmail, // ✅ pre-fill
            billing_address_collection: "required", // ✅ RBI requirement
            payment_intent_data: {
                metadata: {
                    user_id: req.user.id,
                    event_ids: dbTickets.map((t) => t.eventTickets.id).join(","),
                    ticket_ids: dbTickets.map((t) => t.id).join(","),
                    total_amount: totalAmount.toString(),
                },
            },
            success_url: successUrl,
            cancel_url: cancelUrl,
        });

        res.status(200).json({
            status: "success",
            sessionId: session.id,
            url: session.url,
        });
    } catch (err) {
        console.error("Stripe error:", err);
        res.status(500).json({ status: "error", message: err.message });
    }
};

exports.handleWebhook = async (req, res) => {
    const sig = req.headers["stripe-signature"];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    let event;
    try {
        event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err) {
        console.error("Webhook signature verification failed:", err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    try {
        if (event.type === "checkout.session.completed") {
            const session = event.data.object;

            // ✅ Retrieve PaymentIntent metadata
            const paymentIntent = await stripe.paymentIntents.retrieve(session.payment_intent);
            const { user_id, event_ids, ticket_ids, total_amount } = paymentIntent.metadata;

            const lineItems = await stripe.checkout.sessions.listLineItems(session.id, { limit: 100 });

            for (const item of lineItems.data) {
                const price = await stripe.prices.retrieve(item.price.id, { expand: ["product"] });
                const product = price.product;
                const ticketId = product.metadata.ticket_id;
                const eventId = product.metadata.event_id;

                if (!ticketId || !eventId) continue;

                await Order.create({
                    user_id,
                    event_id: eventId,
                    ticket_id: ticketId,
                    total_price: item.amount_total,
                    total_ticket: item.quantity,
                    status: 1,
                });
            }

            console.log("✅ Orders stored via checkout.session.completed:", session.id);
        }

        if (event.type === "payment_intent.succeeded") {
            const paymentIntent = event.data.object;
            const { user_id, event_ids, ticket_ids, total_amount } = paymentIntent.metadata;

            // ✅ If you want to handle PI directly
            await Order.create({
                user_id,
                event_id: event_ids,
                ticket_id: ticket_ids,
                total_price: total_amount,
                total_ticket: 1, // you don’t know line items here, only totals
                status: 1,
            });

            console.log("✅ Order stored via payment_intent.succeeded:", paymentIntent.id);
        }

        res.json({ received: true });
    } catch (err) {
        console.error("❌ Failed storing order:", err.message);
        res.status(500).send();
    }
};

