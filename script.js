// ===============================
// LOADING SCREEN
// ===============================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 1500);

});

// ===============================
// TYPING ANIMATION
// ===============================

const words = [

    "Web Developer",

    "Future App Developer",

    "HTML | CSS | JavaScript Learner"

];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let currentLetter = "";

function typeEffect() {

    if (wordIndex >= words.length) {

        wordIndex = 0;

    }

    currentWord = words[wordIndex];

    currentLetter = currentWord.slice(0, ++letterIndex);

    document.getElementById("typing").textContent = currentLetter;

    if (currentLetter.length === currentWord.length) {

        wordIndex++;
        letterIndex = 0;

        setTimeout(typeEffect, 1200);

    } else {

        setTimeout(typeEffect, 100);

    }

}

typeEffect();

// ===============================
// DARK MODE
// ===============================

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeBtn.textContent = "☀️";

    } else {

        themeBtn.textContent = "🌙";

    }

});
// ===============================
// SCROLL TO TOP BUTTON
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===============================
// CURSOR GLOW
// ===============================

const glow = document.getElementById("cursor-glow");

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});

// ===============================
// VISITOR COUNTER (Demo)
// ===============================

let visitor = 0;

setInterval(() => {

    visitor++;

    document.getElementById("visitor").textContent = visitor;

}, 1000);

// ===============================
// STUDY TIMER
// ===============================

let timer;
let timeLeft = 25 * 60;

function startTimer() {

    clearInterval(timer);

    timer = setInterval(() => {

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        document.getElementById("timer").textContent =
            `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

        if (timeLeft > 0) {
            timeLeft--;
        } else {
            clearInterval(timer);
            alert("🎉 Study Session Complete!");
        }

    }, 1000);

}
// ===============================
// CGPA CALCULATOR
// ===============================

function calculateCGPA(){

    let cgpa = Number(document.getElementById("cgpaInput").value);

    if(cgpa <= 0 || cgpa > 10){

        alert("Please Enter CGPA Between 0 and 10");

        return;

    }

    let percentage = cgpa * 9.5;

    document.getElementById("cgpaResult").innerHTML =
    percentage.toFixed(2) + " %";

}
// ===============================
// MARKS CALCULATOR
// ===============================

function calculateMarks(){

    let m1 = Number(document.getElementById("m1").value) || 0;
    let m2 = Number(document.getElementById("m2").value) || 0;
    let m3 = Number(document.getElementById("m3").value) || 0;
    let m4 = Number(document.getElementById("m4").value) || 0;
    let m5 = Number(document.getElementById("m5").value) || 0;

    let total = m1 + m2 + m3 + m4 + m5;
    let percentage = (total / 500) * 100;

    let grade = "";

    if (percentage >= 90){
        grade = "A+";
    } else if (percentage >= 75){
        grade = "A";
    } else if (percentage >= 60){
        grade = "B";
    } else if (percentage >= 45){
        grade = "C";
    } else if (percentage >= 33){
        grade = "D";
    } else {
        grade = "Fail";
    }

    document.getElementById("totalMarksResult").innerHTML =
        "Total : " + total + " / 500";

    document.getElementById("percentageResult").innerHTML =
        "Percentage : " + percentage.toFixed(2) + "%";

    document.getElementById("gradeResult").innerHTML =
        "Grade : " + grade;

}
// ===============================
// DAILY TASK MANAGER
// ===============================

function addTask(){

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    if(task === ""){
        alert("Please Enter a Task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = "✅ " + task;

    document.getElementById("taskList").appendChild(li);

    input.value = "";

}
// ===============================
// SMART CALCULATOR
// ===============================

function getNumbers(){

    let a = Number(document.getElementById("num1").value);

    let b = Number(document.getElementById("num2").value);

    return {a,b};

}

function add(){

    let {a,b} = getNumbers();

    document.getElementById("calcResult").innerHTML =
    "Result : " + (a+b);

}

function subtract(){

    let {a,b} = getNumbers();

    document.getElementById("calcResult").innerHTML =
    "Result : " + (a-b);

}

function multiply(){

    let {a,b} = getNumbers();

    document.getElementById("calcResult").innerHTML =
    "Result : " + (a*b);

}

function divide(){

    let {a,b} = getNumbers();

    if(b===0){

        alert("Cannot divide by zero");

        return;

    }

    document.getElementById("calcResult").innerHTML =
    "Result : " + (a/b);

}
// ===============================
// SEARCH WEBSITE
// ===============================

function searchWebsite(){

    let value = document.getElementById("searchBox").value.toLowerCase();

    if(value.includes("about")){
        document.getElementById("about").scrollIntoView({behavior:"smooth"});
    }

    else if(value.includes("skills")){
        document.getElementById("skills").scrollIntoView({behavior:"smooth"});
    }

    else if(value.includes("projects")){
        document.getElementById("projects").scrollIntoView({behavior:"smooth"});
    }

    else if(value.includes("contact")){
        document.getElementById("contact").scrollIntoView({behavior:"smooth"});
    }

    else if(value.includes("study")){
        document.getElementById("studyflow").scrollIntoView({behavior:"smooth"});
    }

    else{

        alert("Section Not Found");

    }

}
// ===============================
// STUDY PLANNER
// ===============================

function addStudyPlan(){

    let subject = document.getElementById("subjectName").value;
    let hours = document.getElementById("studyHours").value;

    if(subject==="" || hours===""){

        alert("Please Fill All Fields");

        return;

    }

    let li = document.createElement("li");

    li.innerHTML = "📚 " + subject + " - ⏰ " + hours + " Hours";

    document.getElementById("plannerList").appendChild(li);

    document.getElementById("subjectName").value = "";
    document.getElementById("studyHours").value = "";

}
// ===============================
// ATTENDANCE CALCULATOR
// ===============================

function calculateAttendance(){

    let total = Number(document.getElementById("totalClasses").value);

    let attended = Number(document.getElementById("attendedClasses").value);

    if(total <= 0){

        alert("Please Enter Valid Total Classes");

        return;

    }

    if(attended > total){

        alert("Attended Classes cannot be greater than Total Classes");

        return;

    }

    let percentage = (attended / total) * 100;

    document.getElementById("attendanceResult").innerHTML =
    "Attendance : " + percentage.toFixed(2) + "%";

}
// ===============================
// EXAM COUNTDOWN
// ===============================

function startCountdown(){

    let examDate = new Date(document.getElementById("examDate").value);

    let today = new Date();

    today.setHours(0,0,0,0);
    examDate.setHours(0,0,0,0);

    let diff = examDate - today;

    if(diff < 0){

        document.getElementById("countdownResult").innerHTML =
        "Exam Date Has Passed!";

        return;

    }

    let days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    document.getElementById("countdownResult").innerHTML =
    "Remaining Days : " + days;

}
// ===============================
// STUDY STREAK
// ===============================

let streak = Number(localStorage.getItem("streak")) || 0;

document.getElementById("streakCount").innerHTML =
"Current Streak : " + streak + " Days";

function increaseStreak(){

    streak++;

    localStorage.setItem("streak", streak);

    document.getElementById("streakCount").innerHTML =
    "Current Streak : " + streak + " Days";

}

function resetStreak(){

    streak = 0;

    localStorage.setItem("streak", streak);

    document.getElementById("streakCount").innerHTML =
    "Current Streak : 0 Days";

}
// ===============================
// DARK / LIGHT MODE
// ===============================

function toggleTheme(){

    document.body.classList.toggle("light-mode");

    let btn = document.getElementById("theme-btn");

    if(document.body.classList.contains("light-mode")){

        btn.innerHTML="☀️";

        localStorage.setItem("theme","light");

    }

    else{

        btn.innerHTML="🌙";

        localStorage.setItem("theme","dark");

    }

}

if(localStorage.getItem("theme")==="light"){

    document.body.classList.add("light-mode");

    document.getElementById("theme-btn").innerHTML="☀️";

}
// ===============================
// LOGIN
// ===============================

function loginUser(){

    let email = document.getElementById("loginEmail").value.trim();

    let password = document.getElementById("loginPassword").value.trim();

    if(email === "" || password === ""){

        alert("Please Fill All Fields");

        return;

    }

    document.getElementById("loginMessage").innerHTML =
    "✅ Login Successful (Demo)";

}
// ===============================
// SIGNUP
// ===============================

function signupUser(){

    let name = document.getElementById("signupName").value.trim();
    let email = document.getElementById("signupEmail").value.trim();
    let password = document.getElementById("signupPassword").value.trim();

    if(name==="" || email==="" || password===""){

        alert("Please Fill All Fields");

        return;

    }

    document.getElementById("signupMessage").innerHTML =
    "✅ Account Created Successfully (Demo)";

}
// ===============================
// EDIT PROFILE
// ===============================

function saveProfile(){

    let name = document.getElementById("editName").value;
    let skill = document.getElementById("editSkill").value;

    if(name==="" || skill===""){

        alert("Please Fill All Fields");

        return;

    }

    localStorage.setItem("name",name);
    localStorage.setItem("skill",skill);

    document.getElementById("profileStatus").innerHTML =
    "✅ Profile Updated Successfully";

}
// ===============================
// SETTINGS
// ===============================

function clearData(){

    localStorage.clear();

    alert("All Saved Data Cleared!");

}

function showInfo(){

    alert(
`StudyFlow
Version : 1.0
Developer : Mohammad Asif`
    );

}
// ===============================
// NOTIFICATIONS
// ===============================

function showNotification(){

    document.getElementById("notifyText").innerHTML =
    "📢 Welcome Back Mohammad Asif! Keep Learning 🚀";

}
// ===============================
// SEARCH NOTES
// ===============================

function searchNotes(){

    let input = document.getElementById("searchNotes").value.toLowerCase();

    let cards = document.getElementsByClassName("study-card");

    for(let i=0;i<cards.length;i++){

        let text = cards[i].innerText.toLowerCase();

        if(text.includes(input)){

            cards[i].style.display="block";

        }

        else{

            cards[i].style.display="none";

        }

    }

}
// BOOKMARK NOTES

function bookmarkNote(note){

    localStorage.setItem("bookmark", note);

    alert(note + " Bookmarked Successfully!");

}
// FAVORITE PAPERS

function favoritePaper(paper){

    localStorage.setItem("favoritePaper", paper);

    alert(paper + " Added To Favorites!");

}
// SAVE PROFILE

function saveStudentProfile(){

    localStorage.setItem("studentName","Mohammad Asif");

    alert("Profile Saved Successfully!");

}