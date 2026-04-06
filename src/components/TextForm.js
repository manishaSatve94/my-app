import React, {useState} from 'react'
import copy from "copy-to-clipboard";

export default function TextForm(props) {
    const onclickUpHandler = ()=> {
       let newText = text.toUpperCase();
       setText(newText);
       props.showAlerttext("Convert to upper case!", "success")
    }
     const onclickloweHandler = ()=> {
       let newText = text.toLowerCase();
       setText(newText);
        props.showAlerttext("Convert to Lowe case!", "warning")
    }
       const onclickclearHandler = ()=> {
       let newText =  ' ';
       setText(newText);
    }
       const onclickcopyHandler = ()=> {
        copy(text);
        alert(`You have copied "${text}"`);
    //    setText(newText);
    }
   
     const onChangeHandler = (event)=> {
        setText(event.target.value)
    }
    const [text, setText] = useState('Enter text here');
    return (
        <>
        <div className='container'>
            <h1>{props.titleform}</h1>
            <div className="mb-3">
                <label  className="form-label">Example textarea</label>
                <textarea className="form-control" value ={text} onChange={onChangeHandler} rows="3"></textarea>
            </div>
            <button className="btn btn-primary me-2" onClick={onclickUpHandler}>Chnge to Upper Case</button>
            <button className="btn btn-primary me-2" onClick={onclickloweHandler}>Chnge to lower Case</button>
            <button className="btn btn-primary me-2" onClick={onclickclearHandler}>clear</button>
            <button className="btn btn-primary me-2" onClick={onclickcopyHandler}>Copy text</button>
        </div>
        <div className="container">
            <h6 className="my-3">{text.split(' ').length} word {text.length} character</h6>
            <h6 className="my-3">{0.08 * text.split(' ').length} time to read</h6>
            <p>{text}</p>
            <textarea className="form-control"rows="2"></textarea>
        </div>
        </>
    )
}
