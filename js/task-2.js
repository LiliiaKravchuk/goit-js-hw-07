document.addEventListener("DOMContentLoaded", () => {
  function display_gallery(images_array) {
    const gallery_ul = document.querySelector(".gallery");
    images_array.forEach((item) => {
      const li_m = document.createElement("li");
      li_m.classList.add("lis_g");

      const img_m = document.createElement("img");
      img_m.classList.add("img_n");

      img_m.setAttribute("src", item.url);
      img_m.setAttribute("alt", item.alt);

      //       img_m.src = item.url;
      // img_m.alt = item.alt;
      li_m.appendChild(img_m);

      gallery_ul.appendChild(li_m);
    });

    
  }

  const images = [
    {
      url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260",
      alt: "White and Black Long Fur Cat",
    },
    {
      url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260",
      alt: "Orange and White Koi Fish Near Yellow Koi Fish",
    },
    {
      url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260",
      alt: "Group of Horses Running",
    },
    {
      url: "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
      alt: "Alpine Spring Meadows",
    },
    {
      url: "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
      alt: "Nature Landscape",
    },
    {
      url: "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
      alt: "Lighthouse Coast Sea",
    },
  ];

  display_gallery(images);
});
