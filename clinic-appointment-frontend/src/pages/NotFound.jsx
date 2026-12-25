import { Link } from "react-router-dom";
export default function NotFound(){return <div className="not-found"><span className="eyebrow">404 ERROR</span><h1>Page not found</h1><p>The page you're looking for doesn't exist.</p><Link to="/" className="button button-primary">Return home</Link></div>;}
