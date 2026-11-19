

const student = {
  name: "Alisha",
  age: 20,
  marks: {
  math: 85,
  science: 90,
    english: 78
  },
  getTotal() {
    return this.marks.math + this.marks.science + this.marks.english;
  },
  getAverage() {
    return (this.getTotal() / 3).toFixed(2);
  },
  introduce() {
    return `${this.name} (age ${this.age}) scored ${this.getTotal()} total.`;
  }
};
console.log(student.introduce());
console.log(student.getAverage());