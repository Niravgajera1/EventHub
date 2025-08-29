# 🎉 EventHub  

EventHub is a **Node.js-based Event Management Platform** with **role-based authentication**, **two-factor authentication (2FA)**, **Stripe payment integration**, and **email notifications**.  

It allows **organizers** to create events, **users** to purchase tickets securely, and **admins** to review and approve events.  

---

## ✨ Features  

### 🔑 Authentication & Authorization  
- Role-based system: 👤 **User**, 🎤 **Organizer**, 🛡️ **Admin**  
- JWT authentication with refresh tokens  
- Two-Factor Authentication (2FA) for login security  

### 🎤 Organizer  
- Create events  
- Add tickets to events  
- Receive email notifications on status changes  

### 🛡️ Admin  
- Review submitted events  
- Approve or reject events  
- Notify organizers via email  

### 💳 Payments  
- Integrated with **Stripe**  
- Users can securely purchase event tickets  
- Stripe **webhooks** handle payment confirmation  

### 📩 Email Notifications  
- Organizer receives emails when event status is:  
  - ⏳ Under review  
  - ✅ Approved  
  - ❌ Rejected  

---

## 🛠️ Tech Stack  

- **Backend:** Node.js, Express.js  
- **Database:** MongoDB + Mongoose  
- **Authentication:** JWT + 2FA (Google Authenticator / OTP)  
- **Payment Gateway:** Stripe API + Webhooks  
- **Email Service:** Nodemailer (SMTP)  

---

## 🚀 Getting Started  

### 1️⃣ Clone the repository  
```bash
git clone https://github.com/your-username/EventHub.git
cd EventHub
