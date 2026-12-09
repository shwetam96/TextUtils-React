import React , {useState} from 'react'


export default function TextForm(props) {

    const handleUpClick=()=>{
    //console.log("Uppercase was clicked" + text);
    let newText= text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to uppercase!","success");

    }

    const handleLoClick=()=>{
    //console.log("Uppercase was clicked" + text);
    let newText= text.toLowerCase();
    setText(newText);
     props.showAlert("Converted to lowercase!","success");

    }
    
    const handleclearClick=()=>{
    //console.log("Uppercase was clicked" + text);
    let newText= '';
    setText(newText);
        props.showAlert("Cleared given text!","success");

    }

      const handleonChange=(event)=>{
    //console.log("onchanged");
    setText(event.target.value);

    }

    const [text, setText] = useState('');
    //text='new text';// wrong way to change state
    //setText(new Text); // correct way to change state

  return (
    <>
<div className='container'style={{color:props.mode === 'dark'?'white' : '#042743'}}>

    <h1>{props.heading}</h1>
<div className="mb-3">
  <textarea className="form-control" value={text} onChange={handleonChange} style={{backgroundColor:props.mode === 'dark'?'grey' : 'white',color:props.mode === 'dark'?'white' : '#042743'}} id="textBox" rows="8"></textarea>
</div>
<button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to UpperCase</button>
<button className="btn btn-primary mx-2" onClick={handleLoClick}>Convert to LowerCase</button>
<button className="btn btn-primary mx-2" onClick={handleclearClick}>Clear Text</button>
</div>

<div className='container my-3' style={{color:props.mode === 'dark'?'white' : '#042743'}}>
    <h2>Your text summary</h2>
    <p>{text.split(" ").length} words and {text.length} character</p>
      <p>{0.008 * text.split(" ").length} Minutes read </p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Enter something in the textbox above to preview it here...."}</p>
</div>

</>
    
  )
}

