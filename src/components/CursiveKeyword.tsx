interface CursiveKeywordProps {
  children: string
  className?: string
}

export default function CursiveKeyword({ children, className = '' }: CursiveKeywordProps) {
  return <span className={`cursive-keyword ${className}`}>{children}</span>
}
