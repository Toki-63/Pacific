

const Button = ({children}) => {
  return (
    <>
      <button className="px-7.5 py-4 bg-prime text-white font-bold text-xl rounded-[10px]">
        {children}
      </button>
    </>
  )
}

export default Button
