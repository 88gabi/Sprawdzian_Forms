import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from 'react';
const initialGuests: guest[] = [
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
interface guest {
  id: number,
  name: string,
  email: string,
  phone: string,
  ticketType: string,
}
interface GuestItems{
  g:guest,
  usun:()=>void
}
function GuestItem(guest:GuestItems) {
  var inicjal = guest.g.name.split(" ");
  //const[form,setForm]=useState({name:"",email:"",phoneNo:"",ticke})
  return (
    <article className="list-group-item px-0 py-3">

      <div className="d-flex align-items-center gap-3">

        <div className="guest-avatar">
          {inicjal[0][0] + inicjal[1][0]}
        </div>

        <div className="flex-grow-1">
          <div className="fw-semibold">
            {guest.g.name}
          </div>
          <div className="small text-secondary">
            {guest.g.email}
          </div>
          <div className="small text-secondary">
            {guest.g.phone}
          </div>
        </div>

        <div className="text-end">
          <span className="badge bg-primary">
            {guest.g.ticketType}
          </span>
          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
              onClick={guest.usun}
            >
              Usuń
            </button>
          </div>
        </div>

      </div>

    </article>)
}

function App() {
  const [guests, setGuests] = useState(initialGuests);
  const [form, setForm] = useState({ name: "", email: "", phone: "", ticketType: "standard" });
  const [errors, setErrors] = useState([false, false, false]);
  var b = [false, false, false]
  const [filter, ustawFilter] = useState("wszystko");
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    console.log(guests);
    e.preventDefault();
    if (errors[0] == false && errors[1] == false && errors[2] == false && guests.length < 10) {
      let p = form.phone;
      if (p.length == 9) p = "+48" + p;
      const g: guest = { ...form, id: guests.length + 1, phone: p }
      setGuests([...guests, g])
      //setForm({ name: "", email: "", phone: "", ticketType: "Standard" })
    }
  }
  const handleForm = (e: React.ChangeEvent<HTMLInputElement, HTMLSelectElement>) => {
    setForm(form => ({ ...form, [e.target.name]: e.target.value }));
  }
  const [searchText, setSearchText] = useState("");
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
                {guests.length}  <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {10 - guests.length}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                {guests.length != 10 ? <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span> : <span className="badge bg-success  fs-6">
                  Rejestracja zamknięta
                </span>}
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {guests.length < 10 &&
            <div className="col-lg-4">
              <section className="card shadow-sm p-4">
                <h2 className="h5 fw-bold mb-3">
                  Dodaj uczestnika
                </h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor='name' >Imię i nazwisko</label>
                    {errors[0] ? <input
                      type="text" name='name' id='name'
                      className="form-control is-invalid"
                      placeholder="Jan Kowalski"
                      onChange={handleForm}
                      onBlur={(e) => { if (e.target.value.length <= 3 || e.target.value.trim().indexOf(" ") == -1) { b[0] = true; setErrors([...b]) } else { b[0] = false; setErrors([...b]) } }}
                    /> : <input
                      type="text" name='name' id='name'
                      className="form-control"
                      placeholder="Jan Kowalski"
                      onChange={handleForm}
                      onBlur={(e) => { if (e.target.value.length <= 3 || e.target.value.trim().indexOf(" ") == -1) { b[0] = true; setErrors([...b]) } else { b[0] = false; setErrors([...b]) } }}
                    />}
                    {errors[0] && <div className="invalid-feedback">Podaj poprawne imię i nazwisko.</div>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor='email' > Adres email</label>
                    {errors[1] ? <input
                      type="email" name='email' id='email'
                      className="form-control is-invalid"
                      placeholder="jan.kowalski@mail.com"
                      onChange={handleForm}
                      onBlur={(e) => { if (e.target.value.trim().indexOf("@") == -1) { b[1] = true; setErrors([...b]) } else { b[1] = false; setErrors([...b]) } }}
                    /> : <input
                      type="email" name='email' id='email'
                      className="form-control "
                      placeholder="jan.kowalski@mail.com"
                      onChange={handleForm}
                      onBlur={(e) => { if (e.target.value.trim().indexOf("@") == -1) { b[1] = true; setErrors([...b]) } else { b[1] = false; setErrors([...b]) } }}


                    />}
                    {errors[1] && <div className="invalid-feedback">Podaj poprawny email.</div>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor='phone' >Numer telefonu </label>
                    {b[2] ? <input
                      type="tel" name='phone' id='phone'
                      className="form-control is-invalid"
                      placeholder="123456789"
                      onChange={handleForm}
                      onBlur={(e) => { if (e.target.value.replaceAll(" ", "").length != 12 && e.target.value.replaceAll(" ", "").length != 9) { b[2] = true; setErrors([...b]) } else { b[2] = false; setErrors([...b]) } }}
                    /> : <input
                      type="tel" name='phone' id='phone'
                      className="form-control "
                      placeholder="123456789"
                      onChange={handleForm}
                      onBlur={(e) => { if (e.target.value.length != 12 && e.target.value.length != 9) { b[2] = true; setErrors([...b]) } else { b[2] = false; setErrors([...b]) } }}
                    />}
                    {errors[2] && <div className="invalid-feedback">Podaj poprawny numer telefonu.</div>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor='ticketType' >
                      Rodzaj biletu
                    </label>
                    <select name='ticketType' id='ticketType' onChange={(e) => setForm(form => ({ ...form, ticketType: e.target.value }))}>
                      <option value="standard">Standard</option>
                      <option value="student">Student</option>
                      <option value="vip">VIP</option>
                      <option value="premium">Premium</option>
                      <option value="speaker">Speaker</option>
                    </select>

                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                  >
                    Dodaj uczestnika
                  </button>

                </form>

              </section>
            </div>}


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  {guests.length} uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..." onChange={(e) => setSearchText(e.target.value)}
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select" onChange={(e) => ustawFilter(e.target.value)}>
                    <option value={"wszystko"}>Wszystkie bilety</option>
                    <option value={"standard"}>Standard</option>
                    <option value={"student"}>Student</option>
                    <option value={"vip"}>VIP</option>
                    <option value={"premium"}>Premium</option>
                    <option value={"speaker"}>Speaker</option>
                  </select>
                </div>

              </div>


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">
             
                {guests.map(gu => (((gu.ticketType == filter || filter == "wszystko")&&(gu.name.toLowerCase().includes(searchText)||searchText=="")) && <GuestItem g={gu} key={gu.name} usun={()=>{guests.splice(guests.indexOf(gu),1);setGuests([...guests])}} />))}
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
