// LocalStorage dan saqlangan baholarni olish
let grades = JSON.parse(localStorage.getItem("grades")) || [];

// HTML elementlarni olish
let gradeForm = document.getElementById("gradeForm");
let gradeList = document.getElementById("gradeList");

// Baholarni ekranga chiqarish
function showGrades() {
  gradeList.innerHTML = ""; // eski ro'yxatni tozalash
  grades.forEach((item) => {
    let li = document.createElement("li");
    li.textContent = item.subject + ": " + item.grade;
    gradeList.appendChild(li);
  });
}

// Formaga baho qo‘shish
gradeForm.addEventListener("submit", function(event) {
  event.preventDefault(); // sahifa yangilanib ketmasin

  let subject = document.getElementById("subject").value;
  let grade = document.getElementById("grade").value;

  // yangi bahoni ro'yxatga qo‘shish
  grades.push({ subject: subject, grade: grade });

  // LocalStorage ga yozish
  localStorage.setItem("grades", JSON.stringify(grades));

  // yangilangan ro'yxatni ko'rsatish
  showGrades();

  // inputlarni tozalash
  gradeForm.reset();
});

// Dastlab sahifa ochilganda eski baholarni ko‘rsatish
showGrades();
