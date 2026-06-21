import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGitlab, faLinkedin, faFacebook } from '@fortawesome/free-brands-svg-icons'
import { faInstagram } from '@fortawesome/free-brands-svg-icons/faInstagram'

export default function Social() {
    return (
      <div className="flex ml-5 gap-4 mt-8">
        <Link href="https://gitlab.com/thunpanhasuon" target="_blank" className="text-gray-400 hover:text-black"><FontAwesomeIcon icon={faGitlab} className="w-4 h-4"></FontAwesomeIcon></Link>
        <Link href="https://www.linkedin.com/in/thun-panha-suon-764404410" target="_blank" className="text-gray-400 hover:text-black"><FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" /></Link>
        <Link href="https://facebook.com/yourprofile" target="_blank" className="text-gray-400 hover:text-black"><FontAwesomeIcon icon={faFacebook} className="w-4 h-4" /></Link>
        <Link href="https://facebook.com/yourprofile" target="_blank" className="text-gray-400 hover:text-black"><FontAwesomeIcon icon={faInstagram} className="w-4 h-4" /></Link>
      </div>

    )
}