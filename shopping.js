// aos 
  AOS.init({
    once: false,        
    duration: 1000 
  });

  // villa style fetch api 
  const Cout_BTN = document.querySelector(".btn-count");
const Count = document.querySelector(".count");
let count = 0;

const villas = document.querySelector(".Villa_Style");
let arr = [];

async function Villa_API() {
  try {
    const res = await fetch("https://villa2-api.onrender.com/villa");
    const data = await res.json();
    arr = data;

    villas.innerHTML = "";
    arr.forEach((e) => {
      villas.innerHTML += `
        <div class="col-lg-4 col-md-6 col-12 my-3">
          <div class="card h-100 shadow-sm">
            <img src="${e.name}" alt="villa" 
                 class="card-img-top w-100 h-100 object-fit-cover overflow-hidden">
            <div class="card-body">
              <h5 class="text-center text-capitalize fw-bolder">
                price:
                <span class="fw-normal text-danger">${e.price} Dollar</span>
              </h5>
              <p>${e.description}</p>
              <button class="btn btn-primary text-capitalize fw-semibold purchase-btn">
                purchase now
              </button>
            </div>
          </div>
        </div>`;
    });

    const purchaseBtns = document.querySelectorAll(".purchase-btn");
    purchaseBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        count++;
        Count.textContent = count;
        Count.style.display = "inline-block"; 
      });
    });

  } catch (error) {
    console.log("API not found", error);
    villas.innerHTML = `<p class="text-capitalize text-center fs-5 my-5">
      API loading failed...😒😒
    </p>`;
  }
}

Villa_API();


// contact_us API 
const contact_us = document.querySelector(".CONTACT")
let contact_Api = []

async function contactUs_API(){
  try{
    const response = await fetch("https://contactapi-rvlx.onrender.com/contact")
    const transfer_data = await response.json()
    console.log(transfer_data);

    contact_Api = transfer_data

    contact_Api.forEach((items)=>{
      contact_us.innerHTML +=
      `<div class=" col-lg-12 col-md-12 col-12 " 
      data-aos="fade-right"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine">
                <div class=" my-5 d-lg-flex d-md-flex ">
                    <div>
                    <h1 class=" text-center text-capitalize my-3 fs-3 text-info shadow">Please contact us for any solution</h1>
                    <h4 class=" my-3 mx-5"><i class="fa-solid fa-circle-user mx-3 fs-5 text-primary"></i>${items.name}</h4>
                    <h4 class=" my-3 mx-5"><i class="fa-solid fa-phone-volume mx-3 fs-5 text-primary"></i>${items.phone}</h4>
                    <h4 class=" my-3 mx-5"><i class="fa-brands fa-telegram mx-3 fs-5 text-primary"></i>${items.telegram}</h4>
                    <h4 class=" my-3 mx-5"><i class="fa-solid fa-inbox mx-3 fs-5 text-primary"></i>${items.email}</h4>
                    <h4 class=" my-3 mx-5"><i class="fa-brands fa-facebook mx-3 fs-5 text-primary"></i>${items.fb}</h4>
                    <h4 class=" my-3 mx-5"><i class="fa-brands fa-tiktok mx-3 fs-5 text-primary"></i>${items.tiktok}</h4>
                    </div>
                       <div>
                         <img src="${items.contact_image}" alt="api image not found" class=" w-100 h-100 object-fit-cover overflow-hidden rounded rounded-3">
                        </div>
                </div>
             

            </div>`
    })
    

  }catch(error){
    console.log("Contact API not found!!!", error)
    contact_us.innerHTML = `<p class=" text-capitalize text-center fs-5 my-5">API loading failed...😒😒</p>`
  }
}

contactUs_API()

// Select ALL purchase buttons beside api
const purchaseBtns = document.querySelectorAll(".card .btn");
purchaseBtns.forEach((btns) => {
  btns.addEventListener("click", () => {
  fetch("https://villa2-api.onrender.com/villa")
    .then(res => res.json())
    .then(data => {
      count++;
      Count.textContent = count;
      Count.style.display = "inline-block"; 
      console.log("Fetched data:", data);
    })
    .catch(err => console.error("Fetch Error:", err));
});



});



