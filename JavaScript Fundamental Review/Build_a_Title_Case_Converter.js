function titleCase (phrase) {
let normPhrase = phrase.toLowerCase()
let newPhrase = normPhrase.split(" ")
let result = ""

for (let firstChar of newPhrase){
result += firstChar[0].toUpperCase()
result += firstChar.slice(1)
result += " "
  }

return result.trim()

}
let string=titleCase("HERE IS MY HANDLE HERE IS MY SPOUT")


console.log(string)  
