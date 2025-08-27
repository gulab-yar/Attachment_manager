// import * as React from "react";
// import {
//   Button,
//   Input,
//   Text,
//   makeStyles,
//   shorthands,
//   tokens,
// } from "@fluentui/react-components";
// import { FolderRegular } from "@fluentui/react-icons";

// const useStyles = makeStyles({
//   container: {
//     margin: "16px",
//     maxWidth: "400px",
//     display: "flex",
//     flexDirection: "column",
//     gap: "16px",
//     fontFamily: "Segoe UI, sans-serif",
//   },
//   linkButton: {
//     color: "#0b64c9",
//     fontSize: "14px",
//     fontWeight: 600,
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     padding: 0,
//     textAlign: "left",
//   },
//   libraryList: {
//     display: "flex",
//     marginTop: "10px",
//     flexDirection: "column",
//     gap: "10px",
//     border: `1px solid ${tokens.colorNeutralStroke1}`,
//     borderRadius: "5px",
//     maxHeight: "180px",
//     overflowY: "auto",
//   },
//   libraryItem: {
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//     padding: "8px 12px",
//     borderRadius: "4px",
//     border: `1px solid transparent`,
//     cursor: "pointer",
//     ...shorthands.transition("border", "0.2s"),
//     "&:hover": {
//       backgroundColor: tokens.colorNeutralBackground1Hover,
//     },
//   },
//   selectedItem: {
//     outline: `2px solid red`,
//   },
//   searchInputWrapper: {
//     display: "flex",
//     border: "1px solid gray",
//     borderRadius: "5px",
//     alignItems: "center",
//     width: "100%",
//   },
//   searchInput: {
//     border: "none",
//     outline: "none",
//     width: "100%",
//     padding: "6px 8px",
//     fontSize: "14px",
//   },
// });

// interface Props {
//   libraries: string[];
//   selectedLibrary: string | null;
//   onSelect: (lib: string) => void;
// }

// const LibraryListPage: React.FC<Props> = ({
//   libraries,
//   selectedLibrary,
//   onSelect,
// }) => {
//   const styles = useStyles();
//   const [isListOpen, setIsListOpen] = React.useState(false);
//   const [search, setSearch] = React.useState("");

//   const filteredLibraries = libraries.filter((lib) =>
//     lib.toLowerCase().includes(search.toLowerCase())
//   );

//   const toggleList = () => {
//     setIsListOpen((prev) => !prev);
//   };

//   const handleSelect = (lib: string) => {
//     onSelect(lib);
//     setIsListOpen(false); // close list on select
//     setSearch(""); // reset search
//   };

//   return (
//     <div className={styles.container}>
//       <Text size={500} weight="semibold">
//         Attach files from AODocs
//       </Text>

//       <button className={styles.linkButton} onClick={toggleList} aria-expanded={isListOpen}>
//         {selectedLibrary ? selectedLibrary : "Select library"}
//       </button>

//       {isListOpen && (
//         <>
//           <div className={styles.searchInputWrapper}>
//             <input
//               type="text"
//               placeholder="Search library"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className={styles.searchInput}
//               autoFocus
//             />
//           </div>

//           <div className={styles.libraryList} role="listbox">
//             {filteredLibraries.length === 0 && (
//               <Text>No libraries found</Text>
//             )}
//             {filteredLibraries.map((lib) => (
//               <div
//                 key={lib}
//                 className={`${styles.libraryItem} ${
//                   selectedLibrary === lib ? styles.selectedItem : ""
//                 }`}
//                 onClick={() => handleSelect(lib)}
//                 role="option"
//                 aria-selected={selectedLibrary === lib}
//                 tabIndex={0}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     handleSelect(lib);
//                   }
//                 }}
//               >
//                 <FolderRegular />
//                 <Text>{lib}</Text>
//               </div>
//             ))}
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default LibraryListPage;

import * as React from "react";
import { FolderRegular } from "@fluentui/react-icons";
import { Input, Text, makeStyles, shorthands, tokens } from "@fluentui/react-components";

const useStyles = makeStyles({
  searchInputContainer: {
    display: "flex",
    border: "1px solid gray",
    borderRadius: "5px",
    alignItems: "center",
    width: "90%",
    margin: "15px 0",
  },
  searchInput: {
    border: "none",
    outline: "none",
    width: "300px",
    padding: "6px 10px",
    fontSize: "14px",
  },
  list: {
    display: "flex",
    marginTop: "10px",
    flexDirection: "column",
    gap: "10px",
  },
  listItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 12px",
    borderRadius: "4px",
    border: `1px solid transparent`,
    cursor: "pointer",
    ...shorthands.transition("border", "0.2s"),
    "&:hover": {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
    "&:focus": {
      outline: "2px solid red",
    },
  },
});

interface LibraryPageListProps {
  libraries: string[];
  librarySearch: string;
  setLibrarySearch: (value: string) => void;
  onLibrarySelect: (library: string) => void;
}

export const LibraryPageList: React.FC<LibraryPageListProps> = ({
  libraries,
  librarySearch,
  setLibrarySearch,
  onLibrarySelect,
}) => {
  const styles = useStyles();

  return (
    <>
      <div className={styles.searchInputContainer}>
        <Input
          className={styles.searchInput}
          placeholder="Search libraries"
          value={librarySearch}
          onChange={(e) => setLibrarySearch(e.target.value)}
        />
        <span style={{ backgroundColor: "#097be6ff", padding: "5px 7px 3px" }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="20px"
            viewBox="0 -960 960 960"
            width="20px"
            fill="#e3e3e3"
          >
            <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
          </svg>
        </span>
      </div>

      <div className={styles.list}>
        {libraries.map((lib) => (
          <div
            key={lib}
            className={styles.listItem}
            onClick={() => onLibrarySelect(lib)}
            tabIndex={0}
          >
            <FolderRegular />
            <Text>{lib}</Text>
          </div>
        ))}
      </div>
    </>
  );
};

export default LibraryPageList;
