const form = document.getElementById("main-form")

const outputContainer = document.getElementById("output")

const romanNumerals = [
  ["M", 1000],
  ["CM", 900],
  ["D", 500],
  ["CD", 400],
  ["C", 100],
  ["XC", 90],
  ["L", 50],
  ["XL", 40],
  ["X", 10],
  ["IX", 9],
  ["V", 5],
  ["IV", 4],
  ["I", 1],
]

form.addEventListener("submit", (event) => {
  event.preventDefault()
  output.innerText = ""
  const inputVal = form.children[0].value

  if (checkInput(inputVal)) {
    return
  }
  const singleDigitArr = inputVal.split("").map((item) => Number(item))
  const valueArr = singleDigitArr.map((item, index, array) =>
    Number(`${item}${"0".repeat(array.length - 1 - index)}`)
  )

  convertToRoman(valueArr, singleDigitArr)
})

function convertToRoman(valueArr, singleDigitArr) {
  for (let i = 0; i < valueArr.length; i++) {
    let currVal = valueArr[i]
    for (let j = 0; j < romanNumerals.length; j++) {
      let numeralArr = romanNumerals[j]
      if (currVal === numeralArr[1]) {
        // console.log(numeralArr[1])
        addOutputCharacters(numeralArr[0])
        break
      } else if (
        currVal !== 0 &&
        numeralArr[1] !== 100 &&
        numeralArr[1] * singleDigitArr[i] === currVal &&
        numeralArr[1] !== 1
      ) {
        addOutputCharacters(numeralArr[0].repeat(singleDigitArr[i]))
        break
      } else {
        if (currVal === 0 || romanNumerals.find((item) => item[1] === currVal))
          continue
        const highestValue = [...romanNumerals.flat()]
          .filter((item) => !isNaN(item))
          .find((item) => item < currVal)

        const highestValueArr = romanNumerals.find(
          (item) => item[1] === highestValue
        )

        const minusValue = currVal - highestValue ? currVal - highestValue : 0

        const minusValueArr = romanNumerals.find(
          (item) =>
            item[1] === minusValue / Number(minusValue.toString().charAt(0))
        )

        const repeatAmount = minusValue / minusValueArr[1]

        addOutputCharacters(highestValueArr[0])
        addOutputCharacters(minusValueArr[0].repeat(repeatAmount))
        break
      }
    }
  }
}

function addOutputCharacters(character) {
  outputContainer.innerText += character
}

function checkInput(inputValue) {
  if (!inputValue) {
    output.innerText = "Please enter a valid number"
    return true
  }

  if (Number(inputValue) <= 0) {
    output.innerText = "Please enter a number greater than or equal to 1"
    return true
  }
  if (Number(inputValue) >= 4000) {
    output.innerText = "Please enter a number less than or equal to 3999"
    return true
  }
}
