
// 1️⃣ Get car name from URL
const params = new URLSearchParams(window.location.search);
const carName = params.get("car");

// 2️⃣ Get required HTML elements
const carTitle = document.getElementById("carTitle");
const carousel = document.getElementById("carousel");
const detailsBox = document.getElementById("detailsBox");
const backBtn = document.getElementById("backBtn");



// 4️⃣ All car specifications (DO NOT change keys)
const carDetails = {

  "BMW X5": {
    images: ["https://images.hgmsites.net/med/2023-bmw-x5-xdrive40i-sports-activity-vehicle-front-exterior-view_100860824_m.jpg",
      "https://images.hgmsites.net/med/2022-bmw-x5-xdrive40i-sports-activity-vehicle-side-exterior-view_100806831_m.jpg",
      "https://imgd.aeplcdn.com/664x374/n/cw/ec/152681/x5-facelift-exterior-rear-view.png?isig=0&q=80",
      "https://stimg.cardekho.com/images/carinteriorimages/930x620/BMW/X5-M/8204/1606373622100/dashboard-59.jpg?imwidth=420&impolicy=resize",
      "https://www.bmwofsterling.com/static/dealer-14349/2022_BMW_X5_with_Fine-Grain_Merino_Leather_Upholstery.jpeg"],
    speed: "250 km/h",
    mileage: "12 km/l",
    engine: "3.0L Twin-Turbo",
    fuel: "Petrol",
    price: "₹95 Lakhs",
    link: "https://www.bmw.in/en/all-models/x-series/x5/bmw-x5.html"
  },

  "BMW X7": {
    images: ["https://di-uploads-pod10.dealerinspire.com/billjacobsbmw/uploads/2020/03/BMW-MY20-X7-DetailPage-xDrive40iDrive50i-MakeItYours-1.png",
      "https://imgd.aeplcdn.com/664x374/n/cw/ec/136217/x7-facelift-exterior-rear-view.jpeg?isig=0&q=80",
      "https://www.bmw.cc/content/bmw/marketB4R1/bmw_cc/en_CC/all-models/x-series/x7/2022/bmw-x7-highlights/jcr:content/par/multicontent/tabs/multicontenttab/items/smallteaser_copy/image.transform/smallteaser/image.1718774995108.jpg",
      "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/136217/x7-facelift-interior-dashboard.jpeg?isig=0&q=80&q=80",
      "https://cdni.autocarindia.com/ExtraImages/20181017073349_BMW%20X7%20interior.jpg"],
    speed: "245 km/h",
    mileage: "11 km/l",
    engine: "3.0L Turbo",
    fuel: "Petrol",
    price: "₹1.3 Crore",
    link: "https://www.bmw.in/en/all-models/x-series/x7/bmw-x7-overview.html"
  },

  "BMW M3": {
    images: ["https://images.pexels.com/photos/19094355/pexels-photo-19094355.jpeg?cs=srgb&dl=pexels-lukafernandes-19094355.jpg&fm=jpg",
      "https://www.chicagomotorcars.com/imagetag/9735/4/l/Used-2018-BMW-M3-Sedan-M-Competition-Pkg!-6-Speed-Manual!-FULL-PPF!-Carbon-Fiber!-LOADED-1655848561.jpg",
      "https://media.getedealer.com/w_1920,h_1440,q_75,c_l,v1/trim/IJFQCFHKG5HKXDMYAORUME6VRI.webp",
      "https://delen.s3.ap-southeast-1.amazonaws.com/BMW_M3_carbike360_com_interior_exterior_12_b0a0682221.png",
      "https://mediapool.bmwgroup.com/cache/P9/201312/P90140432/P90140432-the-all-new-bmw-m3-sedan-saloon-interior-upholstery-full-leather-merino-silverstone-interior-trim-fi-600px.jpg"],
    speed: "290 km/h",
    mileage: "10 km/l",
    engine: "3.0L M TwinPower",
    fuel: "Petrol",
    price: "₹1.47 Crore",
    link: "https://www.bmwusa.com/vehicles/m-series/m3-series/bmw-m3-sedan.html"

  },

  "BMW i8": {
    images: ["https://cache1.arabwheels.ae/system/car_generation_pictures/20196/original/Front.?1729745162",
      "https://images.hgmsites.net/med/2017-bmw-i8-coupe-angular-rear-exterior-view_100583510_m.jpg",
      "https://cache3.arabwheels.ae/system/car_generation_pictures/20198/original/Left%20Side.?1729745163",
      "https://carwow-uk-wp-3.imgix.net/2018-bmw-i8-review-6.jpg",
      "https://media.drivingelectric.com/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1597761457/drivingelectric/2018-10/bmw-i8coupe-rex_15.jpg"],
    speed: "250 km/h",
    mileage: "47 km/l",
    engine: "Hybrid Electric",
    fuel: "Hybrid",
    price: "₹2.6 Crore",
    link: "https://www.bmwusa.com/legacy-vehicles/i8.html"
  },

  "BMW Z4": {
    images: ["https://imgd.aeplcdn.com/664x374/n/cw/ec/149075/z4-exterior-left-front-three-quarter-2.jpeg?isig=0&q=80",
      "https://oscarjacobs.co.uk/wp-content/uploads/2022/01/16-Z4-M40i-.jpg",
      "https://imgd.aeplcdn.com/642x361/n/cw/ec/213205/z4-exterior-left-side-view.jpeg?isig=0&q=75",
      "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/201717/z4-interior-dashboard.jpeg?isig=0&wm=1&q=80&q=80",
      "https://img.autocarindia.com/Galleries/20251126034900_BMW_Z4_Final_Edition_Interior.jpg"],
    speed: "250 km/h",
    mileage: "14 km/l",
    engine: "2.0L Turbo",
    fuel: "Petrol",
    price: "₹90 Lakhs",
    link: "https://www.bmw.in/en/all-models/z-series/Z4/2025/bmw-z4-overview.html"
  },

  "Audi Q8": {
    images: ["https://ackodrive-prod.ackoassets.com/image/audi/q8/default/front-view.jpeg",
      "https://media.zigcdn.com/media/model/2024/Aug/side-view-428361295_930x620.jpg",
      "https://auto.hindustantimes.com/htmobile1/audi_q8-2024/images/exterior_audi-q8-2024_rear-view_600x400.jpg",
      "https://hips.hearstapps.com/hmg-prod/images/2024-audi-q8-pr-101-68d3f5d182721.jpg?crop=1.00xw:0.845xh;0,0.117xh&resize=1200:*",
      "https://hips.hearstapps.com/autoweek/assets/s3fs-public/a186319_medium.jpg"],
    speed: "250 km/h",
    mileage: "11 km/l",
    engine: "3.0L V6",
    fuel: "Petrol",
    price: "₹1.05 Crore",
    link: "https://www.audi.in/en/models/q8/q8-suv/"
  },

  "Audi A6": {
    images: ["https://images.hgmsites.net/med/2022-audi-a6-premium-plus-55-tfsi-quattro-front-exterior-view_100824553_m.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/A6/10552/1700631019657/rear-view-119.jpg",
      "https://mediaservice.audi.com/media/fast/v3_xWTb2gbdRzGf366ri65S3pXkjbp2XO5u6wg2fKvS4NGlzJkwoqlsxWcI1zaa5s2_0wuNaOCQxQHgq_UMRjMF7qhnbCBimMOhAmDDgvqC0UU6htR6N44_2wOhlf4vvjy5XkevvA8z6XborfTEhyfuHRn8O7uh5_bQohuU4iec6LX7bTKjYeEEFP4KjV70Tmw3HQWB037YMLpugl7tXkgnUyPJYoHj1ZqjURxZmy8m8iuJBN2tRoUfR5R9AjRd0qI3vd3ZERgoNOqNu2WXdvfctrNRr1dWXWU0blkLl8em89lsqlyOZ8q59J5Z2whn8qMZ8rlTG6hPJ5LOvnxjOpJbIgeT10o9cW5uXZl3pl32ituo9mtit1ZO13LLIpdOz8RG-SR3wgfI3yZ8GdE9hJ5gug-ou8Q_YjoF2hn0RPo6-jX0DfRvyXmzd8YAuMwxhLGHawHxA8TdxCHkN5GvkDgY4IRQh2G1hi-hbaM9iLaabQ2-uOYr2JuYt1F7Ee5jjpAaJ1wjugC2gDaKNoRTDB_wgphPY91hXgCXy--D5H2IT2J7BLIokyivIJaR-2i3iT0J5E6kVtE_iK6jbEH4x6mHzOGWcI8j7mBlcI_gf8fpE9RnyZ8Afkq8ufI91GeQjmBYqPcQNlEfQx1DPVZ1BnUDqG3iNxEm0a7wcgvjNxn5AH6LnQF3SJ2G-M9DBfjS8xZzH-xFKwI1hTWRawtpA-QzyD_QfAc_TP0_0x0DSPPUJvoNSSF4I8MNAidILRM-E3CXzG4ytAyQ29gHceqY72EdRZrwwseog_RZc8WvmfwTeNr4ruH38Z_Ev9VJBlpHekyso3s2fE9AZnAowROESwSfI3gefpH6T9E5F2ivzL8AtonaN8xch09hz6L3iD2H0YMxcNMEzmJJmF8g_E7Ug_SMAGDwDbBbZRelNMoZwivEf6a8A9e9l536quVVqNec-puYbIxWSwdaXTaTmnCnltpVm3Xacdfrsy7S4VUPp2MLzmVxSW3kMpmk3G72lyyCwt2te3E5-ya07ILx1yvUKViKVNKJj1A3SuYW_EaUZhqtCs729EderzmuPa87dqrTqvtHQvpgZ7i7NT_HJtN-rcDAAA?wid=1920",
      "https://img.autocarindia.com/Features/A6_Interior_1200-X-675_px_A.jpg?w=700&c=0",
      "https://imgd.aeplcdn.com/600x337/cw/ec/34013/Audi-A6-Exterior-125231.jpg?wm=1&q=75"],
    speed: "240 km/h",
    mileage: "14 km/l",
    engine: "2.0L TFSI",
    fuel: "Petrol",
    price: "₹72 Lakhs",
    link: "https://www.audi.in/en/models/a6/a6/"
  },

  "Audi A8": {
    images: ["https://content.carlelo.com/media/models/A8L/base/audi-a8-l-1.webp",
      "https://imgd.aeplcdn.com/664x374/ec/8279/img/l/5729.jpg?v=201711021421&q=80",
      "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Audi-A8-2019/6722/1544780383215/side-view-(left)-90.jpg",
      "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/124141/a8-l-interior-dashboard.jpeg?isig=0&q=80&q=80",
      "https://hips.hearstapps.com/hmg-prod/images/2023-audi-a8-pr-117-68a7612313409.jpg?crop=1.00xw:0.845xh;0,0.155xh&resize=1200:*"],
    speed: "250 km/h",
    mileage: "12 km/l",
    engine: "3.0L V6",
    fuel: "Petrol",
    price: "₹1.6 Crore",
    link: "https://www.audiusa.com/en/models/a8/a8-sedan/2024/overview/"
  },

  "Audi RS7": {
    images: ["https://imgcdn.zigwheels.my/large/gallery/exterior/27/1713/audi-rs-7-sportback-full-front-view-273190.jpg",
      "https://pbs.twimg.com/media/FrNteG_WYAIlldh.jpg",
      "https://www.privatecollectionmotors.com/imagetag/510/9/l/Used-2017-Audi-RS-7-Prestige-1690588729.jpg",
      "https://cdni.autocarindia.com/ExtraImages/20130115050823_audi-rs7-detroit-3.jpg",
      "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/48342/rs7-sportback-interior-rear-seats.jpeg?q=80"],
    speed: "305 km/h",
    mileage: "9 km/l",
    engine: "4.0L V8",
    fuel: "Petrol",
    price: "₹2.2 Crore",
    link: "https://www.audiusa.com/en/models/a7/rs7/2026/overview/"
  },

  "Audi R8": {
    images: ["https://images.hgmsites.net/med/2022-audi-r8-v10-performance-quattro-front-exterior-view_100845756_m.jpg",
      "https://i.pinimg.com/736x/dd/e0/dd/dde0dd3f95c0c637f5d984323e5b513c.jpg",
      "https://images.hgmsites.net/med/2022-audi-r8-v10-performance-quattro-side-exterior-view_100845769_m.jpg",
      "https://imgd.aeplcdn.com/600x337/cw/ec/29578/Audi-R8-Exterior-99397.jpg?wm=1&q=75",
      "https://i.ytimg.com/vi/5fx4I9nM9nw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDkDeL1I1AP4Yc2iYKnACKbz2Cqfg"],
    speed: "330 km/h",
    mileage: "8 km/l",
    engine: "5.2L V10",
    fuel: "Petrol",
    price: "₹2.7 Crore",
    link: "https://www.audiusa.com/en/models/r8/r8-heritage/2024/overview/"
  },

  "Tesla Model S": {
    images: ["https://cache2.arabwheels.ae/system/car_generation_pictures/26209/original/Front%20View.?1729747210",
      "https://cache1.arabwheels.ae/system/car_generation_pictures/26208/original/Back%20View.?1729747210",
      "https://www.carsized.com/resources/tesla/model-s/d/2021/sl_244120142_tesla-model-s-2021-side-view_4x.png",
      "https://imgcdn.oto.com/large/gallery/interior/133/2221/tesla-model-s-dashboard-view-448928.jpg",
      "https://cdn.motor1.com/images/mgl/YMo0W/s1/2021-tesla-model-s.jpg"],
    speed: "322 km/h",
    mileage: "630 km/charge",
    engine: "Dual Electric Motor",
    fuel: "Electric",
    price: "₹1.5 Crore",
    link: "https://www.tesla.com/models"
  },

  "Tesla Model 3": {
    images: ["https://images.hgmsites.net/med/2021-tesla-model-3-long-range-awd-front-exterior-view_100783757_m.jpg",
      "https://cache1.arabwheels.ae/system/car_generation_pictures/26194/original/Rear%2B.?1729747206",
      "https://static-cdn.team-bhp.com/prod/new-car-cms/Upcoming-Cars/2024/04/10/470b8649-049e-49b5-8640-685c61707159-TESLA-MODEL-3-eXTERIOR-1.jpg?w=640&dpr=2&optimize=low&format=auto&quality=50",
      "https://stimg.cardekho.com/images/carinteriorimages/930x620/Tesla/Model-3/5251/1693556412217/dashboard-59.jpg?imwidth=420&impolicy=resize",
      "https://static.tcimg.net/vehicles/oem/9ee4ae06b15e75f3/2024-Tesla-Model_3.jpg?auto=format&fit=crop&h=400&w=560"],
    speed: "261 km/h",
    mileage: "491 km/charge",
    engine: "Single Electric Motor",
    fuel: "Electric",
    price: "₹70 Lakhs",
    link: "https://www.tesla.com/model3"
  },

  "Tesla Model X": {
    images: ["https://imgcdn.oto.com/large/gallery/exterior/133/2222/tesla-model-x-full-front-view-580317.jpg",
      "https://cars.usnews.com/pics/size/333x250/images/Auto/custom/15205/2023_Tesla_Model_X_Rear_View_1.jpg",
      "https://www.carsized.com/resources/tesla/model-x/d/2015/sl_279123148_tesla-model-x-2015-side-view_4x.png",
      "https://www.usnews.com/object/image/00000193-c000-d57e-adff-f83be6220000/modelx-85.jpg?update-time=1734093103744&size=responsiveGallery&format=webp",
      "https://www.autoblog.com/.image/w_3840,q_auto:good,c_limit/MjA5MTIyMzYyNzE0MjM2Nzcy/Tesla%2520Model%2520X%2520Plaid.jpg?arena_f_auto"],
    speed: "262 km/h",
    mileage: "560 km/charge",
    engine: "Dual Electric Motor",
    fuel: "Electric",
    price: "₹2 Crore",
    link: "https://www.tesla.com/modelx"
  },

  "Tesla Model Y": {
    images: ["https://stimg.cardekho.com/images/carexteriorimages/930x620/Tesla/Model-Y/6390/1753872856205/front-view-118.jpg?imwidth=420&impolicy=resize",
      "https://images.hgmsites.net/med/2022-tesla-model-y-performance-awd-rear-exterior-view_100833529_m.jpg",
      "https://images.hgmsites.net/med/2022-tesla-model-y-long-range-awd-side-exterior-view_100822636_m.jpg",
      "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/201411/model-y-interior-dashboard.jpeg?isig=0&q=80&q=80",
      "https://cdn-s3.autocarindia.com/tesla/model-y/NewModelY_92.jpg?w=728&q=75"],
    speed: "241 km/h",
    mileage: "525 km/charge",
    engine: "Electric Motor",
    fuel: "Electric",
    price: "₹80 Lakhs",
    link: "https://www.tesla.com/modely"
  },

  "Tesla Roadster": {
    images: ["https://play-lh.googleusercontent.com/33QXFvQq6n2SmV0evab5FR4SkMgv8XoWCM5vF8vWrh0p5IuzdRQy7YgxUmQLo7Nj2w=w526-h296-rw",
      "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/9699805/Roadster_Rear_Profile.jpg?quality=90&strip=all&crop=0,0,100,100",
      "https://hips.hearstapps.com/hmg-prod/images/roadster-2-1611931015.jpg?crop=0.531xw:0.652xh;0.235xw,0.172xh&resize=640:*",
      "https://hips.hearstapps.com/hmg-prod/images/tesla-roadster-25-cars-worth-waiting-for-311-1527124397.jpg",
      "https://s1.cdn.autoevolution.com/images/news/gallery/this-original-tesla-roadster-was-almost-150k-new-how-much-would-you-pay-for-it-now_12.jpg"],
    speed: "400+ km/h",
    mileage: "1000 km/charge",
    engine: "Tri Electric Motor",
    fuel: "Electric",
    price: "₹4 Crore",
    link: "https://www.tesla.com/roadster"
  },
  "Mercedes C-Class": {
  images: ["https://ackodrive-prod.ackoassets.com/image/mercedes-benz/c-class/default/front-view.jpeg",
    "https://cache3.arabwheels.ae/system/car_generation_pictures/24729/original/Rear.?1729746773",
    "https://images.hgmsites.net/med/2025-mercedes-benz-c-class-c-300-sedan-side-exterior-view_100959977_m.webp",
    "https://imgd.aeplcdn.com/370x208/n/cw/ec/178535/c-class-interior-infotainment-system-2.webp?isig=0&q=80",
    "https://imgd.aeplcdn.com/370x208/n/cw/ec/178535/c-class-interior-rear-row-centre-arm-rest.jpeg?isig=0&q=80"],
  speed: "250 km/h",
  mileage: "13 km/l",
  engine: "2.0L Turbo",
  fuel: "Petrol",
  price: "₹65 Lakhs",
    link: "https://www.mercedes-benz.com/en/vehicles/c-class/"
},

"Mercedes E-Class": {
  images: ["https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/Mercedes-Benz-E-Class/5852/front-view-118.jpg?imwidth=420&impolicy=resize",
    "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/Mercedes-Benz-E-Class/5852/rear-view-119.jpg",
    "https://imgd.aeplcdn.com/664x374/n/cw/ec/47336/e-class-exterior-right-side-view.jpeg?q=80",
    "https://stimg.cardekho.com/images/carinteriorimages/930x620/Mercedes-Benz/E-Class/9790/1728652976329/dashboard-59.jpg?imwidth=420&impolicy=resize",
    "https://www.mercedes-benz.co.in/content/dam/india/passengercars/models/E-Class/e-class-w214/OneWeb_Media%20Slider_Interior_3302x1858_V1R0.jpg/1740065409383.jpg?im=Crop,rect=(0,0,3302,1857);Resize=(1280,720)"],
  speed: "240 km/h",
  mileage: "14 km/l",
  engine: "2.0L Turbo",
  fuel: "Petrol",
  price: "₹78 Lakhs",
    link: "https://www.mercedes-benz.co.in/passengercars/models/saloon/e-class/overview.html"
},

"Mercedes G-Class": {
  images: ["https://cache2.arabwheels.ae/system/car_generation_pictures/24918/original/Front%20View.?1729746829",
    "https://cache2.arabwheels.ae/system/car_generation_pictures/24915/original/Back%20View.?1729746829",
    "https://www.shutterstock.com/image-photo/thessalonikigreece-22-june-2021-mercedesbenz-260nw-2533870019.jpg",
    "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/150621/g-class-interior-steering-wheel.jpeg?isig=0&q=80&q=80",
    "https://static-cdn.cars24.com/prod/new-car-cms/Mercedes-Benz/G-Class/2024/03/27/a079f4ef-5491-4f81-942f-3c21d344cdb3-Mercedes-Benz_G-Class_interior_6.jpg?w=640&dpr=2&optimize=low&format=auto&quality=50"],
  speed: "220 km/h",
  mileage: "8 km/l",
  engine: "4.0L V8",
  fuel: "Petrol",
  price: "₹2.2 Crore",
    link: "https://www.mercedes-benz.co.in/passengercars/models/suv/g-class/overview.html"
},

"Mercedes S-Class": {
  images: ["https://cache3.arabwheels.ae/system/car_generation_pictures/25075/original/Front.?1729746877",
    "https://images.hgmsites.net/med/2025-mercedes-benz-s-class-s-500-4matic-sedan-rear-exterior-view_100960115_m.webp",
    "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/AMG-S-63/11732/1725008845860/side-view-(left)-90.jpg",
    "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/48067/s-class-interior-steering-wheel-2.jpeg?isig=0&q=80&q=80",
    "https://image-cdn.hypb.st/https%3A%2F%2Fhypebeast.com%2Fimage%2F2020%2F11%2Fmercedes-maybach-s-class-2021-limo-luxury-german-saloon-10.jpg?q=75&w=800&cbr=1&fit=max"],
  speed: "250 km/h",
  mileage: "12 km/l",
  engine: "3.0L V6",
  fuel: "Petrol",
  price: "₹1.7 Crore",
    link: "https://www.mercedes-benz.co.in/passengercars/models/saloon-long/s-class/overview.html"
},

"Mercedes AMG GT": {
  images: ["https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/AMG-GT-Coupe/11053/1692612348939/front-view-118.jpg",
    "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/AMG-GT-Coupe/11053/1692612348939/rear-view-119.jpg",
    "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/AMG-GT-Coupe/11053/1692612348939/side-view-(left)-90.jpg",
    "https://www.mercedes-benz.co.in/content/dam/hq/passengercars/cars/amg-gt/amg-gt-2-doors-coupe-c192/overview/highlights/02-2025/images/mercedes-amg-gt-c192-higlights-interior-3302x1858-02-2025.jpg/1749042649169.jpg?im=Crop,rect=(0,0,3302,1857);Resize=(1280,720)",
    "https://cdn-ds.com/blogs-media/sites/177/2025/06/12171757/2025_Mercedes-Benz_AMG_63_PerformanceCoupe_B3_O.jpg"],
  speed: "315 km/h",
  mileage: "9 km/l",
  engine: "4.0L V8",
  fuel: "Petrol",
  price: "₹2.7 Crore",
    link: "https://www.mercedes-benz.co.in/passengercars/models/coupe/c192-25-1/overview.html"
},
"Porsche 911": {
  images: ["https://images-porsche.imgix.net/-/media/18BDB8E5546C4BA4A12F88891D661876_76C4D93742CD42E8BEBE222C39477D82_911-carrera-4-gts-front?w=999&q=85&auto=format",
    "https://c8.alamy.com/comp/EA0F3J/porsche-911-998-carrera-red-rear-view-EA0F3J.jpg",
    "https://w0.peakpx.com/wallpaper/325/41/HD-wallpaper-2022-porsche-911-gt3-color-guards-red-side-car.jpg",
    "https://images-porsche.imgix.net/-/media/974C0AB65D05491CAAC8B705D350128D_162081AFA6E14DABA15B47A567BB7DAB_911-carrera-gts-cockpit-desktop-myt?w=1299&q=85&auto=format",
    "https://images-porsche.imgix.net/-/media/88625537F80F43B88867D88EB62AB4D7_A9E7FCDD78234101A0032EC3ED7D7A1A_EX25W12ID0007-911-carrera-gts-seats?w=1575&h=886&q=45&crop=faces%2Centropy%2Cedges&auto=format"],
  speed: "330 km/h",
  mileage: "9 km/l",
  engine: "3.0L Flat-6",
  fuel: "Petrol",
  price: "₹1.9 Crore",
    link: "https://www.porsche.com/international/models/911/"
},

"Porsche Cayman": {
  images: ["https://cache2.arabwheels.ae/system/car_generation_pictures/30478/original/Front%20View.?1736816019",
    "https://cache2.arabwheels.ae/system/car_generation_pictures/30473/original/Back%20View.?1736816017",
    "https://cache2.arabwheels.ae/system/car_generation_pictures/30482/original/Left%20Side%20View.?1736816020",
    "https://i.ytimg.com/vi/9gpG8uO1vmw/maxresdefault.jpg",
    "https://img.autocarindia.com/Galleries/20171018103740_Porsche-718-GTS%20-3.jpg?w=728&q=75"],
  speed: "275 km/h",
  mileage: "10 km/l",
  engine: "2.0L Turbo",
  fuel: "Petrol",
  price: "₹1.2 Crore",
    link: "https://www.porsche.com/international/models/718/718-models/718-cayman/"
},

"Porsche Panamera": {
  images: ["https://imgcdn.zigwheels.my/large/gallery/exterior/28/232/porsche-panamera-full-front-view-296522.jpg",
    "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/911/11757/1762933836560/rear-view-119.jpg",
    "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/165641/panamera-exterior-left-side-view.jpeg?isig=0&q=80&q=80",
    "https://stimg.cardekho.com/images/carinteriorimages/930x620/Porsche/Panamera/11350/1701081714848/dashboard-59.jpg?imwidth=420&impolicy=resize",
    "https://cdni.autocarindia.com/ExtraImages/20231107061711_Porsche%202.jpg"],
  speed: "300 km/h",
  mileage: "11 km/l",
  engine: "2.9L V6",
  fuel: "Petrol",
  price: "₹1.7 Crore",
    link: "https://www.porsche.com/international/models/panamera/"
},

"Porsche Macan": {
  images: ["https://images.hgmsites.net/med/2022-porsche-macan-awd-front-exterior-view_100840463_m.jpg",
    "https://images.hgmsites.net/med/2023-porsche-macan-awd-rear-exterior-view_100861220_m.jpg",
    "https://images.hgmsites.net/med/2018-porsche-macan-turbo-awd-side-exterior-view_100617364_m.jpg",
    "https://a.storyblok.com/f/322327/1940x1320/14d007c472/ma22t3cid0006-macan-s-cockpit.jpg/m/990x673/smart/filters:format(webp)",
    "https://di-uploads-pod2.dealerinspire.com/waltersporsche/uploads/2021/04/2021-porsche-macan-seating.jpeg"],
  speed: "245 km/h",
  mileage: "13 km/l",
  engine: "2.0L Turbo",
  fuel: "Petrol",
  price: "₹85 Lakhs",
    link: "https://www.porsche.com/international/models/macan/"
},

"Porsche Taycan": {
  images: ["https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Taycan-2024/11515/1707404051019/front-view-118.jpg",
    "https://images.hgmsites.net/med/2022-porsche-taycan-4-cross-turismo-awd-rear-exterior-view_100852730_m.jpg",
    "https://auto.hindustantimes.com/htmobile1/porsche_taycan/images/exterior_porsche-taycan_right-side-view_930x620.jpg",
    "https://imgd.aeplcdn.com/1280x720/cw/ec/41891/Porsche-911-Exterior-168104.jpg?wm=0",
    "https://images-porsche.imgix.net/-/media/0159E97EE5474A1B86F88D2B40530013_BBE002BF00A04731B825D25B496B78BD_EX24Q3EID0004-taycan-turbo-s-interior?w=1276&h=718&q=45&crop=faces%2Centropy%2Cedges&auto=format"],
  speed: "260 km/h",
  mileage: "500 km/charge",
  engine: "Dual Electric Motor",
  fuel: "Electric",
  price: "₹2.3 Crore",
    link: "https://www.porsche.com/international/models/taycan/"
}

};

// 5️⃣ Render details (THIS is the critical part)
if (carName && carDetails[carName]) {

  const d = carDetails[carName];

  // Set title
  if (carTitle) {
    carTitle.innerText = carName;
  }

  // Clear previous content
  carousel.innerHTML = "";
  detailsBox.innerHTML = "";

  // Load images into carousel
  d.images.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = carName;
    carousel.appendChild(img);
  });

  // Load specifications
  detailsBox.innerHTML = `
    <p><strong>Top Speed:</strong> ${d.speed}</p>
    <p><strong>Mileage:</strong> ${d.mileage}</p>
    <p><strong>Engine:</strong> ${d.engine}</p>
    <p><strong>Fuel Type:</strong> ${d.fuel}</p>
    <p><strong>Price:</strong> ${d.price}</p>
    <br>
   <div class="align">
  <a href="${d.link}" target="_blank" class="test-drive-btn">
    View Official Page
  </a>
  </div>
  `;

} else {
  // Fallback if something goes wrong
  if (detailsBox) {
    detailsBox.innerHTML = "<p>Car specifications not available.</p>";
  }
}
// 3️⃣ Back button functionality
if (backBtn) {
  backBtn.addEventListener("click", () => {
    history.back();
  });
}
// ---------------- CAROUSEL CONTROLS ----------------
let currentIndex = 0;

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function updateCarousel() {
  const width = carousel.querySelector("img")?.clientWidth || 0;
  carousel.style.transform = `translateX(${-currentIndex * width}px)`;
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) currentIndex = carousel.children.length - 1;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= carousel.children.length) currentIndex = 0;
    updateCarousel();
  });
}