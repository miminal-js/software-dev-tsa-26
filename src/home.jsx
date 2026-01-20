import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
    const nav = useNavigate();
    function toCam() {
            nav('/cam');
        }

  return (
    <>
   <nav>
     <img class="logo" src="src/assets/logo- transparent.png" />
     <div class="links">
       <a class="active" href="/home">Home</a>
       <a href="/cam">Start Hearing</a>
       <a href="https://github.com/miminal-js/software-dev-tsa-26" target="_blank" >Source Code</a>
     </div>
   </nav>

      <div>
        <img src="src/assets/logo- with words.png" />
       <h2>because seeing doesn't mean believing</h2>
       <button onClick={toCam}>start hearing</button>
       </div>
    </>
  )
}

export default Home
