var main = document.getElementById("main");

var one = document.getElementById("one");
var two = document.getElementById("two");
var three = document.getElementById("three");
var four = document.getElementById("four");

main.style.display = "grid";
main.style.gridTemplateColumns = "50% 50%";
main.style.gridTemplateRows = "50% 50%";
main.style.height = "100vh";

function styleBox(box) 
{
  box.style.border = "1px solid black";
  box.style.display = "flex";
  box.style.alignItems = "center";
  box.style.justifyContent = "center";
  box.style.fontSize = "16px";
  box.style.padding = "10px";
  box.style.background = "white";
}

styleBox(one);
styleBox(two);
styleBox(three);
styleBox(four);

one.innerText = "( BELIEVE IN YOURSELF )";
two.innerText = "( PRACTICE EVERYDAY )";
three.innerText = "( STAY POSITIVE ALWAYS )";
four.innerText = "( NEVER STOP LEARNING )";

one.addEventListener("mouseenter", function()
 {
  one.style.background = "blue";
});
one.addEventListener("mouseleave", function() 
{
  one.style.background = "white";
});

two.addEventListener("mouseenter", function() 
{
  two.style.background = "green";
});
two.addEventListener("mouseleave", function()
 {
  two.style.background = "white";
});

three.addEventListener("mouseenter", function()
 {
  three.style.background = "red";
});
three.addEventListener("mouseleave", function()
 {
  three.style.background = "white";
});

four.addEventListener("mouseenter", function()
 {
  four.style.background = "purple";
});
four.addEventListener("mouseleave", function() 
{
  four.style.background = "white";
});