exports.generateRandomString = (length = 6, isNumber = false) => {
  const characters = isNumber
    ? "0123456789"
    : "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";

  if (isNumber) {
    result += "123456789".charAt(Math.floor(Math.random() * 9)); // First character cannot be '0'
  } else {
    result +=
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz123456789".charAt(
        Math.floor(Math.random() * characters.length - 1)
      );
  }

  for (let i = 0; i < length - 1; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  return result;
};
