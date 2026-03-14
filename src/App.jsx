import Book from './component/Book.jsx';
import bookOne from '../public/book_one.webp';
import bookTwo from '../public/book_two.webp';
import bookThree from '../public/book_three.webp';
import './App.css';
import ContactCard from './component/ContactCard.jsx';

export default function App() {
  return (
    <div>
      <h1 class="title">My Favorite Books</h1>
      <div className="container">
        <Book image={bookOne} alt="Macbeth" nameOfBook="Macbeth"  nameOfAuthor="Willam Shakespeare" />
        <Book image={bookTwo} alt="Romeo and Juliet" nameOfBook="Romeo and Juliet"  nameOfAuthor="Willam Shakespeare" />
        <Book image={bookThree} alt="Unseen Realm" nameOfBook="Unseen Realm"  nameOfAuthor="Michael Heiser" />
      </div>
      <div>
        <ContactCard myName="Patrick Ushie" jobTitle="Front end developer" email="ushieeliezer@gmail.com" />
        <ContactCard myName="Esther John" jobTitle="UI Designer" email="estherjohn56@gmail.com" />
      </div>
    </div>
  );
}