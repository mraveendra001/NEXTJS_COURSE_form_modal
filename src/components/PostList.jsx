
import { useState } from "react";
import NewPost from "./NewPost";
import Post from "./Post";
import classes from './PostList.module.css';
import Modal from "./Modal";
function PostList({isPosting,onStopPosting}) {
  
    //  const [enteredBody, setEnteredBody]=useState("");
    //  const[enteredText,setEnteredText]= useState("");
    //  const [modalIsVisible,setModalIsVisible] =useState(true);
        const [posts,setPosts]=useState([]);
     
        function addPostHandler({postData}) {
        //    setPosts([postData,...posts]); - this is not ideal , coz its depemding on previous values in post
         setPosts((existingPosts)=>[postData,...existingPosts]); // this will automatically recieve the exisitng data , since it depends on previous state sanpshot ,
         // coz react doesnt update state , instantly it wil schedule , this is way react ensures u get the perfect state when there are multiple state updates
         // so not only if new state , is not found in array , if its depending on prev state
        

        }
        // function hideModalHandler(){
        //     setModalIsVisible(false);
        // }

        // function changeBodyHandler(event) {
        //    setEnteredBody(event.target.value);
        // }
        //    function changeAuthorHandler(event) {
        //     setEnteredText(event.target.value);
        // }

        // let modalContent ;

        // if(modalIsVisible){

        //     modalContent= (
        //     <Modal onClose={hideModalHandler}>
        //     <NewPost 
        //        onBodyChange={changeBodyHandler}
        //        onAuthorChange={changeAuthorHandler}
        //       />
        //                </Modal>
        //     )
        // }
    
  return (
    <>
   {/* {modalContent} */}
   {isPosting &&(
            <Modal onClose={onStopPosting}>
            <NewPost 
            //    onBodyChange={changeBodyHandler}
            //    onAuthorChange={changeAuthorHandler}
               onCancel={onStopPosting}
               onAddPost={addPostHandler}
              />
                       </Modal>
            ) }
     <ul className={classes.posts}>
       
      {/* <Post author ={enteredText} body={enteredBody}/> */}
      {/* <Post author ="Max" body="Check out the full course"/> */}
      {posts.map((post)=><Post author={post.author} body={post.body}/>)}
     </ul>
     </>
 )
}

export default PostList;