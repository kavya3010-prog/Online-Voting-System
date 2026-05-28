let rahul = 0;
let priya = 0;
let amit = 0;

function vote(candidate) {

  if(candidate === "Rahul Sharma") {
    rahul++;
    document.getElementById("rahulVotes").innerText = rahul;
  }

  else if(candidate === "Priya Patel") {
    priya++;
    document.getElementById("priyaVotes").innerText = priya;
  }

  else if(candidate === "Amit Verma") {
    amit++;
    document.getElementById("amitVotes").innerText = amit;
  }

  alert("Vote submitted successfully!");
}

function resetVotes() {
  rahul = 0;
  priya = 0;
  amit = 0;

  document.getElementById("rahulVotes").innerText = 0;
  document.getElementById("priyaVotes").innerText = 0;
  document.getElementById("amitVotes").innerText = 0;

  alert("All votes have been reset!");
}