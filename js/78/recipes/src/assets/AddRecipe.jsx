import React from 'react';
import { useState } from 'react';

export default function AddRecipe({setRecipes}) {
    const [name, setName] = useState('');
    const [picture, setPicture] = useState('');
    const [ing, setIng] = useState('');
    const [added, setAdded] = useState(false);

    function handleSubmit(e){
        e.preventDefault();

        const newRecipe = {
            name: name,
            picture: picture,
            ingredients: ing
        }

        setRecipes(prevRecipes => [...prevRecipes, newRecipe]);
        setAdded(true);
        setName('');
        setPicture('');
        setIng('');
    }


  return (
   <form onSubmit={handleSubmit}>
    <p>Add a Recipe</p>
    <label >Name</label>
    <input
  type="text"
  value={name}
  onChange={e => {setName(e.target.value);
    setAdded(false);
  }}
/>
    <label >Picture</label>
    <input type="text"
    value={picture} 
    onChange={e => {setPicture(e.target.value);
        setAdded(false);}
    }/>
    <label >Ingredients</label>
    <textarea
  value={ing}
  onChange={e => {setIng(e.target.value);
    setAdded(false);}
  }
/>
{added && <p>🎉 Recipe added successfully!</p>}
    <button type="submit">Submit</button>
   </form>
  )
}

