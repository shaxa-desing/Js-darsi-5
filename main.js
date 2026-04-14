// object 
// const book = {
//   title: 'HarryPoter',
//   author: 'Mark Manson',
//   pages: 600,
// }
// console.log(Bu kitobning nomi ${book.title},uning mua'lifi ${book.author},uning varaqlar soni ${book.pages}ta ni tashqil qiladi)
// console.log(book['title']);

// console.log(typeof(book))

// methodlarni ko`rib chiqamiz 

// const user = {
//   name: 'Ali',
//   age: 24,
//   sayHelllo: function(firstName) {
//     console.log(Hello, ${firstName} )
//   }
// }

// user.sayHelllo('Vali')


// Mini exercises

const book = {
  title: 'HarryPoter',
  author: 'Mark Manson',
  getSummary: function() {
    console.log(Harry Potter and the Philosopher's Stone — Oddiy bola ekanini bilgan Garri sehrgar ekanini anglab, sehrli olamdagi sarguzashtlarini boshlaydi.);
  }
 }
 book.getSummary()
