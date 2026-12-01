import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from 'react'

interface GuestProps {
  id: number,
  name: string[],
  email: string,
  phone: string,
  ticketType: string,
}

const initialGuests = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];


const [guests, setGuests] = useState<GuestProps[]>([
  {
    id: 1,
    name: ["Anna", "Kowalska"],
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: ["Jan", "Nowak"],
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: ["Maria", "Wiśniewska"],
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
])


function GuestItem({ ...props }: GuestProps) {
  return (
    <article className="list-group-item px-0 py-3">

      <div className="d-flex align-items-center gap-3">

        <div className="guest-avatar">
          {(props.name[0])[0] + (props.name[1])[0]}
        </div>

        <div className="flex-grow-1">
          <div className="fw-semibold">
            {props.name[0] + " " + props.name[1]}
          </div>
          <div className="small text-secondary">
            {props.email}
          </div>
          <div className="small text-secondary">
            {props.phone}
          </div>
        </div>

        <div className="text-end">
          <span className="badge bg-primary">
            {props.ticketType}
          </span>
          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
            >
              Usuń
            </button>
          </div>
        </div>

      </div>

    </article>
  )
}

function Form() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNo: '',
    ticketType: '',
  })

  function handleChange(event) {
    const { name, value } = event.target
    setFormData(previous => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      console.error('Formularz ma błędy!', errors)
      return
    }

    setGuests(previous => [
      ...previous,
      {
        id: NaN, //zapomnialem jak counter robic
        name: formData.name.trim().split(" "),
        email: formData.email,
        phone: formData.phoneNo,
        ticketType: formData.ticketType
      },
    ])

    formData.name = ""
    formData.email = ""
    formData.phoneNo = ""
    formData.ticketType = ""

  }

  function validateEmail() {
    if (!(formData.email.includes("@") && formData.email.includes("."))) {
      return 'Musi mieć poprawny format adresu e-mail'
    }
    else return ""
  }

  function validatePhone() {
    if (!(formData.phoneNo.trim().length == 9 || formData.phoneNo.trim().length == 12)) {
      return 'Musi zawierać 9 cyfr (lub 12 znaków z nr kierunkowym). '
    }
    else return ""
  }

  function validateForm() {
    const errors: Partial<Record<keyof GuestProps, string>> = {}
    const [firstName, lastName] = formData.name.trim().split(" ")
    if (formData.name.trim() === "") {
      errors.name = 'Pole nie może być puste'
    } else if (formData.name.trim().length < 3) {
      errors.name = 'Minimum 3 znaki'
    }
    else if ((firstName[0] != firstName[0].toUpperCase) && (lastName[0] != lastName[0].toUpperCase)) {
      errors.name = 'Pierwsza litera imienia i nazwiska powinny być wielką literą'
    }
    errors.email = validateEmail()

    errors.phone = validatePhone()

    if (!(formData.ticketType == "")) {
      errors.ticketType = 'Musi zostać wybrana jedna z dostępnych opcji'
    }
    return errors;
  }

  return (
    <div className="col-lg-4">
      <section className="card shadow-sm p-4">
        <h2 className="h5 fw-bold mb-3">
          Dodaj uczestnika
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">
              Imię i nazwisko
            </label>
            <input
              type="text"
              id='name'
              name='name'
              // zapamietac is invalid klase bootstrap css
              className="form-control"
              placeholder="Jan Kowalski"
              value={formData.name}
              onChange={handleChange}
            />
            <label className="form-label">
              Adres e-mail
            </label>
            <input
              type="email"
              id='email'
              name='email'
              className="form-control"
              value={formData.email}
              onChange={handleChange}
            />
            <label className="form-label">
              Numer Telefonu
            </label>
            <input
              type="text"
              id="phoneNo"
              name='phoneNo'
              className="form-control"
              value={formData.phoneNo}
              onChange={handleChange}
            />
            <label className="form-label">Rodzaj biletu</label>
            <select className="form-control" id="ticketType" name='ticketType' value={formData.ticketType} onChange={handleChange}>
              <option value="" hidden>Wybierz bilet</option>
              <option value="Standard">Standard</option>
              <option value="Student">Student</option>
              <option value="VIP">VIP</option>
              <option value="Premium">Premium</option>
              <option value="Speaker">Speaker</option>
            </select>
            <div className="invalid-feedback">
              Podaj poprawne imię i nazwisko.
            </div>
          </div>


          {/* TODO: Registration form */}

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Dodaj uczestnika
          </button>

        </form>
      </section>
    </div>
  )
}



function App() {


  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <Form />

          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {/* <!-- GUESTS --> */}
                {initialGuests.map(guest => (

                  <GuestItem key={guest.id} id={guest.id} name={guest.name.trim().split(" ")} email={guest.email} phone={guest.phone} ticketType={guest.ticketType} />
                ))}

                 {/* {guests.map(guest => (

                  <GuestItem key={guest.id} id={guest.id} name={guest.name} email={guest.email} phone={guest.phone} ticketType={guest.ticketType} />
                ))} */}


              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
