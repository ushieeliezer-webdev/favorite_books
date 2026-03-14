import '../index.css';

export default function Book({image, alt, nameOfBook, nameOfAuthor}) {
    return (
      <div className='book'>
        <img src={image} alt={alt} />
        <h1>{nameOfBook}</h1>
        <p>{nameOfAuthor}</p>
      </div>
    );
}