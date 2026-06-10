import React from 'react'

function Footer() {
  return (
    <>
    <footer className='mt-[120px]'>
      <hr className='text-white' />
<div className="max-w-[1200px] mx-auto flex items-center justify-between text-white py-[30px]">
  
<h1>© 2018-2022 RitmStyle</h1>
<ol className='flex items-center gap-[20px]'>
   <li className='hover:text-red-800'><a href="">Главная</a></li>
    <li className='hover:text-red-800'><a href="">Сеансы</a></li>
    <li className='hover:text-red-800'><a href="">Отзывы</a></li>
    <li className='hover:text-red-800'><a href="">Контакты</a></li>
</ol>
<div className='flex items-center gap-[20px] text-[20px]'>
 <a target='blank' href=""> <i class="fa-brands fa-instagram"></i></a>
<a target='blank' href=""><i class="fa-brands fa-facebook"></i></a>
<a target='blank' href=""><i class="fa-brands fa-tiktok"></i></a>
<a target='blank' href="./Header.jsx"><i class="fa-solid fa-house"></i></a>
</div>

</div>
    </footer>


    </>
  )
}

export default Footer