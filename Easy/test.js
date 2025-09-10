let palindrome = (x) => {
  const toStrX = String(x);
  const toArray = toStrX.split("");

  const reverceToArray = [...toArray].reverse();

  const count = Math.floor(toArray.length / 2);

  for (let i = 0; i < count; i++) {
    if (toArray[i] !== reverceToArray[i]) {
      return false;
    }
  }
  return true;
};

console.log(palindrome(121));
