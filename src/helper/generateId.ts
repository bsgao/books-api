function generateId() {
  let id = 3;

  return function (): number {
    const generatedId = id;
    id++;
    return generatedId;
  };
}

export default generateId();