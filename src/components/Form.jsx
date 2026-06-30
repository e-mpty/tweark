export function Form({ handleChecked, ...props }) {
  return (
    <form
      action="#"
      onSubmit={props.handleSubmit}
      className="flex flex-col gap-2 items-start justify-center border border-base-300 p-4"
    >
      <input
        type="text"
        name="text"
        id="text"
        className="input border p-base"
        value={props.name}
        onChange={props.handleChange}
      />
      Accept the conditions
      {props.children}
      <input
        type="checkbox"
        onChange={handleChecked}
        checked={props.checked}
        className="checkbox border"
        value={props.name}
      />
      <div className={`${props.checked === true ? "aura" : ""} w-full`}>
        <button
          type="submit"
          disabled={!props.checked}
          className={`btn btn-primary w-full p-base`}
          onClick={props.resetCount}
        >
          Submit form
        </button>
      </div>
    </form>
  );
}
