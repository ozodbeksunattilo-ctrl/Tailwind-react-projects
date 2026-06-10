import React from 'react'

function Header() {
  return (
<>
<header>
<div className='max-w-[1200px] mx-auto'>
<nav className='py-6 px-6  flex items-center gap-7 justify-between'>
    <img src="./src/assets/images/Group 1.png" alt=""></img>

<div>
  <ol className='flex items-center gap-5 text-white'>
    <li className='hover:text-red-800'><a href="">Главная</a></li>
    <li className='hover:text-red-800'><a href="">Сеансы</a></li>
    <li className='hover:text-red-800'><a href="">Отзывы</a></li>
    <li className='hover:text-red-800'><a href="">Контакты</a></li>
    <li className='hover:text-red-800'><a href="">Новости</a></li>
    <li className='hover:text-red-800'><a href="">Обо мне</a></li>
    <li className='hover:text-red-800'><a href="">Блог</a></li>
  </ol>



</div>
<button className='py-[9px] px-[25px] bg-[#018ABE] text-white rounded-[5px]'>Записаться на сеанс</button>

</nav>

<hr className='text-white' />
</div>



</header>



</>
  );
}

export default Header;

