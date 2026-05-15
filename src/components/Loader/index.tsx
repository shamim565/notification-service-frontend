const Loader = ({isAbsolute, ...props}: {isAbsolute?: boolean}) => (
  <span
    className={`flex justify-center items-center w-full ${
      isAbsolute ? 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' : ''
    }`}
    {...props}
  >
    {[...Array(3)].map((_, index) => (
      <div
        key={index}
        className={
          'w-2 h-2 bg-green-500 rounded-full shadow-[0_0_3px_rgba(255,255,255,0.9)] mr-2 last:mr-0 animate-ping'
        }
        style={{
          animationDelay: `${index * 600}ms`,
          animationDuration: '800ms',
        }}
      ></div>
    ))}
  </span>
)

export default Loader
