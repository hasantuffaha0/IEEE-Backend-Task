function repeatLetters(word, number) {
  if (typeof word !== "string" || typeof number !== "number" || Number.isNaN(number) || number < 1) {
    throw new Error("Invalid input: 'word' must be a string and 'number' must be at least 1.");
  }

  let result = "";

  for (let i = 0; i < word.length; i++) {
    result += word[i].repeat(number);
  }

  return result;
}

// Examples:
console.log(repeatLetters("Hi", 3));
console.log(repeatLetters("AB", 2));