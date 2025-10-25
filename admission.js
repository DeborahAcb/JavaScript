let admissions = [
  { name: "KAHUMUZA MUNIHIZI HILLARY", indexNumber: "U1223/687", district: "KABAROLE", courseName: "BSc. Accounting (EVE)", totalWeight: 43.7 },
  { name: "ATUHAIRE MAURICE", indexNumber: "U0859/919", district: "KAMPALA", courseName: "BSc. Accounting (EVE)", totalWeight: 41.3 },
  { name: "SSEMATIMBA REAGAN", indexNumber: "U3941/595", district: "KAMPALA", courseName: "BSc. Accounting (EVE)", totalWeight: 40.0 },
  { name: "NAMYALO HILDAH", indexNumber: "U2167/518", district: "MUKONO", courseName: "BSc. Accounting (EVE)", totalWeight: 39.5 },
  { name: "NAKAYIZA MARIETTA", indexNumber: "U0013/620", district: "BUIKWE", courseName: "BSc. Accounting (EVE)", totalWeight: 38.8 },
  { name: "NAKABUGO RENITAH", indexNumber: "U1688/542", district: "KAMPALA", courseName: "BSc. Accounting (EVE)", totalWeight: 38.7 },
  { name: "NAKALEMBE PATIENCE ESTHER", indexNumber: "U2663/546", district: "WAKISO", courseName: "BSc. Accounting (EVE)", totalWeight: 38.4 },
  { name: "CHANCE ARTHER", indexNumber: "U1144/540", district: "NTUNGAMO", courseName: "BSc. Accounting (EVE)", totalWeight: 37.6 },
  { name: "MUGARURA SAMSON", indexNumber: "U0068/593", district: "MBARARA", courseName: "BSc. Accounting (EVE)", totalWeight: 37.2 },
  { name: "WASSWA JOHN V. KAGOLO", indexNumber: "U0048/993", district: "MASAKA", courseName: "BSc. Accounting (EVE)", totalWeight: 37.2 }
];


console.log("All Students:");
admissions.forEach(function(student) {
  console.log(
    "Name:", student.name,
    "\nIndex Number:", student.indexNumber,
    "\nDistrict:", student.district,
    "\nCourse:", student.courseName,
    "\nTotal Weight:", student.totalWeight,
    "\n"
  );
});


let topStudent = admissions.reduce(function(previous, current) {
  if (previous.totalWeight > current.totalWeight) {
    return previous;
  } else {
    return current;
  }
});

console.log("Top Student:");
console.log(
  "Name:", topStudent.name,
  "\nIndex Number:", topStudent.indexNumber,
  "\nDistrict:", topStudent.district,
  "\nCourse:", topStudent.courseName,
  "\nTotal Weight:", topStudent.totalWeight,
  "\n"
);


let kampalaStudents = admissions.filter(function(student) {
  return student.district === "KAMPALA";
});
console.log("Students from Kampala:");
kampalaStudents.forEach(function(student) {
  console.log(student.name, "-", student.courseName, "(", student.totalWeight, ")");
});


localStorage.setItem("admissions", JSON.stringify(admissions));
console.log("Admission data saved to localStorage!");


let retrievedData = JSON.parse(localStorage.getItem("admissions"));
console.log("\nRetrieved Data from localStorage:");
retrievedData.forEach(function(student) {
  console.log(student.name, "(", student.indexNumber, ")", "-", student.courseName);
});
