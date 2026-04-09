import React from 'react'
import { uniqueId } from '../../../services/seido-helpers';
import { TruckFrontFill } from 'react-bootstrap-icons';
export function Helloworld(props) {

  const fallbackAnimal = React.useMemo(() => ({
    id: uniqueId(),
    name: 'Simba',
    type: 'Lion',
    age: 3,
  }), []);

  const sourceAnimal = props.animal ?? fallbackAnimal;

  // Stores the animal currently being edited in the controlled form.
  const [animal, setAnimal] = React.useState(sourceAnimal);
  const [savedAnimal, setSavedAnimal] = React.useState(sourceAnimal);

  React.useEffect(() => {
    setAnimal(sourceAnimal);
    setSavedAnimal(sourceAnimal);
  }, [sourceAnimal]);

  // Updates the matching animal property whenever an input value changes.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setAnimal((currentAnimal) => ({
      ...currentAnimal,
      [name]: name === 'age' ? (value === '' ? '' : Number(value)) : value,
    }));
  };

  // Restores the form back to the animal passed in through props.
  const handleUndo = () => {
    setAnimal(sourceAnimal);
  };

  // Saves the current animal state and prints it to the console.
  const handleSave = () => {
    console.log('Saved animal:', animal);
    setSavedAnimal(animal);
  };

  return (
    <>
      <h2>Create an Animal</h2>

      {/* Controlled form: React state owns the current input values. */}
      <form>
        <div>
          <label htmlFor="animal-name">Name</label>
          <input id="animal-name" name="name" type="text" value={animal.name} onChange={handleChange} required />
        </div>

        <div>
          <label htmlFor="animal-type">Type</label>
          <input id="animal-type" name="type" type="text" value={animal.type} onChange={handleChange} required />
        </div>

        <div>
          <label htmlFor="animal-age">Age</label>
          <input id="animal-age" name="age" type="number" min="0" value={animal.age} onChange={handleChange} required />
        </div>

        <button type="button" onClick={handleUndo}>Undo</button>
        <button type="button" onClick={handleSave}> <TruckFrontFill className="bi text-body-secondary flex-shrink-0 me-3" width="1.75em" height="1.75em"/> Save </button>
      </form>

      {/* Shows the latest animal that was saved from the form. */}
      {savedAnimal && (
        <div>
          <h3>Saved animal</h3>
          <p>Name: {savedAnimal.name}</p>
          <p>Type: {savedAnimal.type}</p>
          <p>Age: {savedAnimal.age}</p>
          <p>Id: {savedAnimal.id}</p>
        </div>
        
      )}
    </>
  )
}








/* Exercise
1. Make an uncontrolled form that allows the user to set the details of an animal. 
   That is name, type, age, //DONE and an id that is generated when the form is submitted. //DONE
*/ 


/* Exercise
1. Modify the animal controlled form that handles changes. Make sure you have
  - props.animal to allow you to change the properties of an animal
  - animal as a state
  - value in the <input> tags
  - a change handler
  - an onUndo and onSave handler
*/