import { useState } from "react";
import './Createuser.css';

const Createuser=(props)=>{
    const intialstateform={id:null,productname:"",customername:"",stock:"",price:""}
    const[addweb,setaddweb]=useState(intialstateform)

    const handleInput=(event)=>{
        const{name,value}=event.target 
        setaddweb({...addweb,[name]:value})
    }
    const handleSubmit=(event)=>{
        event.preventDefault()
        if(!addweb.productname || !addweb.customername || !addweb.stock || !addweb.price)return;
        props.info2(addweb)
        setaddweb(intialstateform)
    }
    return(
        <div className="create-outer">
            <form children="createform">
                <label className="createlabel">productname:</label>
                <input  className="createinput" type="text" name="productname" onChange={handleInput}  value={addweb.productname}/><br/>
                <label className="createlabel">customername:</label>
                <input  className="createinput"type="text" name="customername" onChange={handleInput} value={addweb.customername}/><br/>
                <label className="createlabel">stock:</label>
                <input  className="createinput" type="number"name="stock" onChange={handleInput} value={addweb.stock}/><br/>
                <label className="createlabel">price:</label>
                <input className="createinput"type="number" name="price" onChange={handleInput} value={addweb.price}/><br/>
                <button  className="create-button"onClick={handleSubmit}>Add new product</button>
            </form>
        </div>
    )
}
export default Createuser