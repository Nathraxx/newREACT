import React from 'react'

import { seedGenerator } from '../../../services/seido-helpers'
import Animal from '../../../models/animal'

const tableHeaders = ['name', 'type', 'age', 'mood']

const _seeder = new seedGenerator()
const _animalData = [
  // seedMany creates mock animals for the table examples.
  ...new Animal().seedMany(_seeder, 8),
  ...new Animal().seedMany(_seeder, 4, 'Zebra'),
  ...new Animal().seedMany(_seeder, 4, 'Elephant')
]

export function TableTemplate08(props) {
  // Handles clicks on a table row and forwards the clicked row id to the parent callback.
  const onClickRow = (e) => {
    e.rowid = e.currentTarget.dataset.rowid
    if (props?.onClickRow) props.onClickRow(e)
  }

  return (
    <>
      <h1>Table template using bootstrap 08</h1>
      <h2>{props?.subtitle || 'Animal table'}</h2>

      <div className="row mb-2 text-center">
      {
        props?.headers?.map((item, idx) =>
          <div key={idx} className="col-md-3 themed-grid-head-col">{item}</div>
        )
      }
      </div>

      {
        props?.initialData?.map((row) =>
          <div key={row.id} data-rowid={row.id} className="row mb-2 text-center" onClick={onClickRow}>
            <div className="col-md-3 themed-grid-col">{row?.name}</div>
            <div className="col-md-3 themed-grid-col">{row?.kind}</div>
            <div className="col-md-3 themed-grid-col">{row?.age}</div>
            <div className="col-md-3 themed-grid-col">{row?.mood}</div>
          </div>
        )
      }
    </>
  )
}

function UsingTableTemplate08(props) {
  // Filters the shared animal list so this table only shows the requested animal type.
  const data = _animalData.filter((animal) => animal.kind === props.kind)

  // Finds the clicked animal from the filtered data and shows a simple alert message.
  const onClickRow = (e) => {
    const animal = data.find((item) => item.id === e.rowid)

    if (animal) {
      alert(`${animal.name} the ${animal.kind} was clicked`)
    }
  }

  return (
    <TableTemplate08
      headers={tableHeaders}
      initialData={data}
      onClickRow={onClickRow}
      subtitle={props.title}
    />
  )
}

// Renders the table example preconfigured to show only zebras.
export function UsingTableTemplate08Zebras() {
  return <UsingTableTemplate08 kind="Zebra" title="Zebras" />
}

// Renders the table example preconfigured to show only elephants.
export function UsingTableTemplate08Elephants() {
  return <UsingTableTemplate08 kind="Elephant" title="Elephants" />
}

/* Exercises
1. Follow the table template steps to create table animals. Each row should show
   Animal name, type, age och mood
2. add a click event to the row in the table that displays an alert() a message of what animal
   has been clicked
3. Create two Table-use components. One components only displays Zebras, the other only elephants 
*/
