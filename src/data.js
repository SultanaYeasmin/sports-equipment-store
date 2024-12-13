const productData = [
    {
      image: "https://i.ibb.co.com/VphdZYG/Pro-Cricket-Bat.jpg",
      itemName: "Pro Cricket Bat",
      categoryName: "Sports Equipment",
      description: "High-quality cricket bat designed for professional-level performance.",
      price: 120.99,
      rating: 4.8,
      customization: "Extra grip, Hit paper included",
      processingTime: "3-5 business days",
      stockStatus: 25,
      userEmail: "john.doe@example.com",
      userName: "John Doe"
    },
    {
      image: "https://i.ibb.co.com/8PDzm5y/Football.jpg",
      itemName: "Football",
      categoryName: "Sports Equipment",
      description: "Premium quality football suitable for professional matches.",
      price: 39.99,
      rating: 4.7,
      customization: "Custom logos, Different colors",
      processingTime: "2-4 business days",
      stockStatus: 50,
      userEmail: "jane.smith@example.com",
      userName: "Jane Smith"
    },
    {
      image: "https://i.ibb.co.com/px4ptH7/Tennis-Racket.jpg    ",
      itemName: "Tennis Racket",
      categoryName: "Sports Equipment",
      description: "Lightweight racket perfect for competitive players.",
      price: 85.50,
      rating: 4.6,
      customization: "Grip size adjustment, Custom colors",
      processingTime: "5-7 business days",
      stockStatus: 15,
      userEmail: "emily.brown@example.com",
      userName: "Emily Brown"
    },
    {
      image: "https://i.ibb.co.com/dmFm0x3/Yoga-Mat.jpg",
      itemName: "Yoga Mat",
      categoryName: "Fitness Gear",
      description: "Durable, non-slip yoga mat for all levels of practice.",
      price: 20.99,
      rating: 4.9,
      customization: "Custom designs, Eco-friendly materials",
      processingTime: "1-2 business days",
      stockStatus: 40,
      userEmail: "chris.jones@example.com",
      userName: "Chris Jones"
    },
    {
      image: "https://i.ibb.co.com/KyVQSh8/Boxing-Gloves.jpg",
      itemName: "Boxing Gloves",
      categoryName: "Sports Equipment",
      description: "Professional boxing gloves with reinforced padding for comfort.",
      price: 55.00,
      rating: 4.5,
      customization: "Custom logos, Different colors",
      processingTime: "3-5 business days",
      stockStatus: 10,
      userEmail: "michael.williams@example.com",
      userName: "Michael Williams"
    },
    {
      image: "https://i.ibb.co.com/NTg4nNw/Basketball.jpg",
      itemName: "Basketball",
      categoryName: "Sports Equipment",
      description: "Durable basketball for indoor and outdoor play.",
      price: 35.00,
      rating: 4.3,
      customization: "Custom logo printing",
      processingTime: "2-4 business days",
      stockStatus: 30,
      userEmail: "olivia.martin@example.com",
      userName: "Olivia Martin"
    },
    {
      image: "https://i.ibb.co.com/NCVWnJg/Baseball-Glove.jpg",
      itemName: "Baseball Glove",
      categoryName: "Sports Equipment",
      description: "Premium leather glove for professional-level baseball players.",
      price: 89.99,
      rating: 4.7,
      customization: "Custom stitching, Custom logo",
      processingTime: "3-6 business days",
      stockStatus: 12,
      userEmail: "david.lee@example.com",
      userName: "David Lee"
    },
    {
      image: "https://i.ibb.co.com/GFGjNHw/Soccer-Shoes.jpg",
      itemName: "Soccer Shoes",
      categoryName: "Sports Equipment",
      description: "High-performance soccer shoes for advanced players.",
      price: 120.00,
      rating: 4.9,
      customization: "Custom name or logo",
      processingTime: "5-7 business days",
      stockStatus: 22,
      userEmail: "susan.harris@example.com",
      userName: "Susan Harris"
    },
    {
      image: "https://i.ibb.co.com/z6xPTLf/Swimming-Goggles.jpg",
      itemName: "Swimming Goggles",
      categoryName: "Sports Equipment",
      description: "Anti-fog swimming goggles designed for competitive swimmers.",
      price: 15.99,
      rating: 4.6,
      customization: "Color options, Personalized text",
      processingTime: "1-2 business days",
      stockStatus: 60,
      userEmail: "kevin.thomas@example.com",
      userName: "Kevin Thomas"
    },
    {
      image: "https://i.ibb.co.com/4SMQGGG/Hiking-Backpack.jpg",
      itemName: "Hiking Backpack",
      categoryName: "Outdoor Gear",
      description: "Durable hiking backpack with multiple compartments.",
      price: 75.00,
      rating: 4.4,
      customization: "Custom colors, Add patches",
      processingTime: "3-5 business days",
      stockStatus: 18,
      userEmail: "daniel.jackson@example.com",
      userName: "Daniel Jackson"
    }
  ];
  import { useState, useEffect } from 'react'

// assets
// import logo from '../assets/logo.png'
// const themes = [
//   'light',
//   'dark',
//   'cupcake',
//   'bumblebee',
//   'emerald',
//   'corporate',
//   'synthwave',
//   'retro',
//   'cyberpunk',
//   'valentine',
//   'halloween',
//   'garden',
//   'forest',
//   'aqua',
//   'lofi',
//   'pastel',
//   'fantasy',
//   'wireframe',
//   'black',
//   'luxury',
//   'dracula',
//   'cmyk',
//   'autumn',
//   'business',
//   'acid',
//   'lemonade',
//   'night',
//   'coffee',
//   'winter',
// ]
// const Navbar = () => {
//   // use theme from local storage if available or set light theme
//   const [theme, setTheme] = useState(
//     localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light'
//   )

//   // set theme state in localstorage on mount & also update localstorage on state change
//   useEffect(() => {
//     localStorage.setItem('theme', theme)
//     const localTheme = localStorage.getItem('theme')
//     // add custom data-theme attribute to html tag required to update theme using DaisyUI
//     document.querySelector('html').setAttribute('data-theme', localTheme)
//   }, [theme])
//   return (
//     <div className='navbar bg-base-100 shadow-lg px-4 sm:px-8'>
//       <div className='flex-1'>
//         <img src={logo} alt='OM' className='btn btn-ghost p-0' />
//         <h1 className='text-lg font-bold mx-4'>Theme Toggler</h1>
//       </div>
//       <div className='flex-none'>
//         {/* Toggle Dropdown */}

//         <select
//           name='theme'
//           className='py-2 px-1 rounded border-2 focus-none outline-none'
//           onChange={e => setTheme(e.target.value)} //Updating the state here
//           id=''
//         >
//           {themes.map(theme => (
//             <option key={theme} value={theme}>
//               {theme[0].toUpperCase() + theme.slice(1)}
//             </option>
//           ))}
//         </select>
//       </div>
//     </div>
//   )
// }
// export default Navbar