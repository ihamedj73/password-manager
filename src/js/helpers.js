export const randomPasswordChars = function () {
  const numbers = "123456789".split("");
  const esChars = "!#$%&()*+".split("");
  const lowerStr = "abcdefghijklmnopqrstuvwxyz".split("");
  const upperStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const allChars = upperStr.concat(numbers, esChars, lowerStr);

  let passList = [];
  while (true) {
    for (let i = 0; i <= 12; i++) {
      const randomNumber = Math.trunc(Math.random() * allChars.length);
      passList.push(allChars[randomNumber]);
    }

    // check there is at least one number in passList
    let isNum = numbers.some((num) => passList.includes(num));
    // Check there is at leas one especial character in PassList
    let isEsChar = esChars.some((char) => passList.includes(char));
    // Check there is at leas one loser character in PassList
    let isLower = lowerStr.some((char) => passList.includes(char));
    // Check there is at leas one upper character in PassList
    let isUpper = upperStr.some((char) => passList.includes(char));

    if (isNum && isEsChar && isLower && isUpper) break;
    else passList = [];
  }

  return passList.join("");
};

export const copyToClipboard = (text) => navigator.clipboard.writeText(text);
