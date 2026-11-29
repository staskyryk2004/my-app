function Lists(){
    const programs= ["Python","PHP","Kotlin","Javascript",];
    const platforms= ["Linux","MacOS","Windows","Android",];
    return(
        <>
    <div className="grid-container">
        <div className="grid-item">
        <h2>Мої мови програмування:</h2>
        <ul>
            {programs.map((program) => (<li><b>{program}</b></li>))}
        </ul>  
        </div>
         <div className="grid-item">
          <h2>Мої операційні системи:</h2>
        <ul>
            {platforms.map((platform) => (<li><b>{platform}</b></li>))}
        </ul>   
         </div>
    </div>
        
        </>
    );
}
export default Lists;