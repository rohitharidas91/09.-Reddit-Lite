import SearchBar from "../SearchBar/SearchBar"
import styles from "./Header.module.css"


export default function Header() {
    return (
        <div className={styles.container}>
            <img className={styles.logo} src="https://upload.wikimedia.org/wikipedia/commons/b/b4/Reddit_logo.svg" alt="logo" />
            <SearchBar className={styles.searchBar}/>
        </div>
    )
}