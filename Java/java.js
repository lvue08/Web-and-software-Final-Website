window.addEventListener('load', function(){

  // Here's the data that we'll use to populate the image gallery
  var images = [
    {path: "Images/IMG_5320.JPG", description:"Picture of my graduation"},
    {path: "Images/PicMa_2822063_1756392675746.jpg", description:"A picture of my senior photos"},
    {path: "Images/IMG_0270.JPG", description:"Me pointing out towards the sea"},
    {path: "Images/IMG_0811.JPG", description:"Me playing my last year of highschool soccer"},
    {path: "Images/IMG_5100.JPG", description:"My graduation picture with my family"},
    {path: "Images/IMG_20250521_111506_268.webp", description:"Picture of my playing volleyball"}
  ];

  const mainImg = document.getElementById("mainImg");
  const h3 = document.getElementById("caption");
  const btnPrev = document.getElementById("btnPrev")
  const btnNext = document.getElementById("btnNext")

  let currentImg = 0;

    function showImage(imgObj){
    mainImg.src = imgObj.path;
    mainImg.alt = imgObj.description;
    h3.innerHTML = imgObj.description;
  }

  showImage(images[currentImg]);

  btnNext.addEventListener("click", function(){
    currentImg++;
    if(currentImg == images.length){
        currentImg = 0;
    }
    showImage(images[currentImg]);
  })

  btnPrev.addEventListener("click", function(){
    currentImg--;
    if(currentImg < 0){
      currentImg = images.length - 1;
    }
    showImage(images[currentImg]);
  })
























  });