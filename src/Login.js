import {useState} from 'react';
function Login(){
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [checked, setChecked] = useState(true);

function handleLogin(e){
    setLogin(e.target.value);
}
function handlePassword(e){
    setPassword(e.target.value);
}
function handleChecked(e){
    setChecked(e.target.checked);
}
function handleSubmit(e){
    e.preventDefault();
    alert("Дані введено правильно!");
}
return(
    <>
    <div className="login-container">
     <h2>Форма для входу в аккаунт</h2>
    <form onSubmit={handleSubmit}>
        <div className="form-group">
         <label>Ввести логін:</label>
        <input type="text" value={login} onChange={handleLogin}></input><br></br>   
        </div>
        <div className="form-group">
         <label>Ввести пароль:</label>
        <input type="password" value={password} onChange={handlePassword}></input><br></br>   
        </div>
        <div className="form-group checkbox-group">
        <input type="checkbox" checked={checked} onChange={handleChecked}></input><label>Запамятати мене</label><br></br>
        </div>
        <div className="submit-group">
          <input type="submit" value="Увійти"></input>   
        </div>
    </form>   
    </div>
    </>
)
}
export default Login;