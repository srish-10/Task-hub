import React, { useState } from "react";
import styled, { css } from "styled-components";

// Styled Components — create named styled primitives below.
// Do not use CSS files or inline styles here.

// TODO: Row — flex wrapper for the input and button
const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
`;

// TODO: Input — styled <input>
//   • Base styles: padding, border-radius, font, background
//   • Border colour changes based on a `hasvalue` prop ("true" / "false")
//   • Focus ring on :focus
const Input = styled.input`
  flex: 1;
  min-width: 0;
  padding: 12px 16px;
  font-size: 15px;
  font-family: inherit;
  border-radius: 8px;
  background-color: #faf9f7;
  outline: none;

  border: 1px solid
    ${({ hasvalue }) =>
    hasvalue === "true" ? "#d87953" : "#d9d3cc"};

  transition: all 0.2s ease;

  &::placeholder {
    color: #99918a;
  }

  &:focus {
    border-color: #d87953;
    box-shadow: 0 0 0 3px rgba(216, 121, 83, 0.15);
  }

`;

// TODO: AddButton — styled <button>
//   • Base styles: padding, border-radius, font-weight, colour
//   • Use the css helper for a disabled variant (opacity + not-allowed cursor)
const AddButton = styled.button`
  padding: 12px 22px;
  border: none;
  border-radius: 8px;
  background-color: #d87953;
  color: white;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background-color: #bf6542;
  }

  ${({ disabled }) =>
    disabled &&
    css`
      opacity: 0.6;
      cursor: not-allowed;
    `}
`;

export default function AddTodo({ onAdd }) {
  // Add Local state with useState Hook for the input value
  const [text, setText] = useState('')
  function handleSubmit() {
    // TODO: call onAdd(text.trim()) and clear input; guard against empty string
    if (!text.trim()) return
    onAdd(text.trim());
    setText("")
  }



  function handleKeyDown(e) {
    // TODO: call handleSubmit on Enter
   

    if (e.key == "Enter") {
      handleSubmit()

    }
  }

  // TODO: replace plain elements with your styled components
  // Pass hasvalue={text.length > 0 ? "true" : "false"} to Input
  // Pass disabled={!text.trim()} to AddButton
  return (
    <Row>
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="New todo..."
        hasvalue={text.length > 0 ? "true" : "false"}
      />
      <AddButton onClick={handleSubmit} disabled={!text.trim()}>Add</AddButton>
    </Row>
  );
}
