const quote =
  '“Sesungguhnya ilmu (yang bermanfaat) itu hanya dapat diraih dengan pengagungan (rasa hormat kepada ilmu dan ahlinya).”';

function AnimatedQuote() {
  return (
    <p className='text-body-lg font-medium text-neutral-300'>
      <span className='sr-only'>{quote}</span>

      <span aria-hidden='true'>
        {quote.split(' ').map((word, index) => (
          <span
            key={index}
            className='quote-word mr-1.5'
            style={{ animationDelay: `${index * 0.25}s` }}
          >
            {word} {''}
          </span>
        ))}
      </span>
    </p>
  );
}

export default AnimatedQuote;
