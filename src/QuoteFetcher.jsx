import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";

// Styled Components — create named styled primitives below.
// Do not use CSS files or inline styles here.

// TODO: Card — outer <section> wrapper

const Card = styled.section`
  background-color: #ffffff;
  border: 1px solid #e5ded6;
  border-radius: 14px;
  padding: 28px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
`;

// TODO: CardHeading — styled <h3>

const CardHeading = styled.h3`
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #22232b;
  margin: 0 0 20px;
`;

// TODO: pulse — keyframes animation (fade opacity in and out for loading state)

const pulse = keyframes`
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }

  100% {
    opacity: 1;
  }
`;

// TODO: LoadingText — styled <p> that applies the pulse animation

const LoadingText = styled.p`
  font-size: 14px;
  color: #8b8580;
  animation: ${pulse} 1.5s ease-in-out infinite;
`;

// TODO: StatusText — styled <p> whose colour changes based on a `variant` prop
//   variant="error" → red  |  default → muted grey

const StatusText = styled.p`
  font-size: 14px;
  font-weight: 500;

  color: ${({ variant }) =>
    variant === "error" ? "#c0392b" : "#8b8580"};
`;

// TODO: Quote — styled <blockquote> (left-border accent, background tint)

const Quote = styled.blockquote`
  margin: 0;
  padding: 16px 20px;
  border-left: 4px solid #d87953;
  background-color: #faf9f7;
  border-radius: 0 8px 8px 0;
`;

// TODO: QuoteText — styled <p> (italic, comfortable line-height)

const QuoteText = styled.p`
  font-size: 16px;
  font-style: italic;
  line-height: 1.8;
  color: #45454f;
  margin: 0 0 10px;
`;

// TODO: QuoteAuthor — styled <footer> (small, uppercase, muted)

const QuoteAuthor = styled.footer`
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #8b8580;
`;

export default function QuoteFetcher() {
  // Add State for : quote, loading, error

  const [quote, setQuote] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null)

  useEffect(() => {


    let cancelled = false
    async function fetchData() {

      try {
        setLoading(true);
        setError(null)
        
        
        const response = await fetch("https://dummyjson.com/quotes/random");
        if (!response.ok) {
          throw new Error("Error");
        };
        const data = await response.json();
        if (!cancelled) {
          setQuote(data);
        }

      } catch (error) {
        if (!cancelled) {
          setError(error.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }

    }

    fetchData()

    return()=>{
      cancelled = true
    }

  }, []);

  // TODO: Add plain elements with your styled components
  return (
    <section>
      <h3>Motivational Quote</h3>
      { /* TODO: show LoadingText when loading, StatusText when error, and Quote when quote is available */}
      {loading && (
      <LoadingText>Fetching Inspiration...</LoadingText>
    )}

    {!loading && error && (
      <StatusText variant="error">
        {error}
      </StatusText>
    )}

    {!loading && !error && quote && (
      <Quote>
        <QuoteText>{quote.quote}</QuoteText>
        <QuoteAuthor>— {quote.author}</QuoteAuthor>
      </Quote>
    )}
    
    </section>
  );
}