import styles from "./SearchBar.module.css";

export default function SearchBar() {
    return (
        <form className={styles.searchBar}>
            <label htmlFor="search-input">
                Search:
            </label>
            <input
                id="search-input"
                type="text"
                placeholder="Ask me anything!"
                className={styles.searchInput}
            />
            <button type="submit" className={styles.searchButton}>
                GO!
            </button>
        </form>
    )
}