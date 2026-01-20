 import classes from './NewPost.module.css';
 import {  useState } from 'react';
function NewPost({onCancel,onAddPost}){

    
     const [enteredBody, setEnteredBody]=useState("");
     const[enteredText,setEnteredText]= useState("");

     //stateData is an array , it always has 2 values in that array [currentstatevalue, function that updates it]
    //stateData[0] - value 
    //stateData[1]- state updating function 
    
           function changeBodyHandler(event) {
           setEnteredBody(event.target.value);
        }
           function changeAuthorHandler(event) {
            setEnteredText(event.target.value);
        }
           function submitHandler(event){
             event.preventDefault();

             const postData={
                 body:enteredBody,
                 author:enteredText
             };
             onAddPost({postData});
             onCancel();
           }
    return (
   <form className={classes.form} onSubmit={submitHandler}>
        <p>
        <label htmlFor="body">Text</label>
        <textarea id="body" required rows={3} onChange={changeBodyHandler}/>
        </p>
       
        <p>
        <label htmlFor="name">Your name</label>
        <input type="text" id="name" required onChange={changeAuthorHandler}/>
        </p>
          <p className={classes.actions}>
            <button>Submit</button>
            <button type="button" onClick={onCancel}>Cancel</button>
          </p>
   </form>  
    )
}

export default NewPost;