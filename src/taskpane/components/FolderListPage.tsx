// import * as React from "react";
// import {
//   Button,
//   Input,
//   Text,
//   makeStyles,
//   tokens,
//   shorthands,
// } from "@fluentui/react-components";
// import { FolderRegular, Open16Regular } from "@fluentui/react-icons";

// const useStyles = makeStyles({
//   container: {
//     margin: "16px",
//     maxWidth: "400px",
//     display: "flex",
//     flexDirection: "column",
//     gap: "16px",
//     fontFamily: "Segoe UI, sans-serif",
//   },
//   folderList: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "12px",
//     marginTop: "15px",
//   },
//   folderItem: {
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//     padding: "8px 12px",
//     borderRadius: "4px",
//     border: `1px solid transparent`,
//     cursor: "pointer",
//     justifyContent: "space-between",
//     ...shorthands.transition("border", "0.2s"),
//     "&:hover": {
//       backgroundColor: tokens.colorNeutralBackground1Hover,
//     },
//   },
//   leftSide: {
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//   },
//   selectedItem: {
//     outline: `2px solid red`,
//   },
//   bottomNav: {
//     marginTop: "auto",
//     display: "flex",
//     justifyContent: "flex-start",
//   },
// });

// interface Props {
//   library: string;
//   folders: string[];
//   selectedFolder: string | null;
//   onSelect: (folder: string) => void;
//   onBack: () => void;
//   search: string;
//   setSearch: (val: string) => void;
// }

// const FolderListPage: React.FC<Props> = ({
//   library,
//   folders,
//   selectedFolder,
//   onSelect,
//   onBack,
//   search,
//   setSearch,
// }) => {
//   const styles = useStyles();
//   const filtered = folders.filter((f) =>
//     f.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className={styles.container}>
//       <Text size={500} weight="semibold">Folders in "{library}"</Text>

//       <Input
//         placeholder="Search folder"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <div className={styles.folderList}>
//         {filtered.map((folder) => (
//           <div
//             key={folder}
//             className={`${styles.folderItem} ${selectedFolder === folder ? styles.selectedItem : ""}`}
//             onClick={() => onSelect(folder)}
//           >
//             <div className={styles.leftSide}>
//               <FolderRegular />
//               <Text>{folder}</Text>
//             </div>
//             <Open16Regular />
//           </div>
//         ))}
//       </div>

//       <div className={styles.bottomNav}>
//         <Button appearance="secondary" onClick={onBack}>Previous</Button>
//       </div>
//     </div>
//   );
// };

// export default FolderListPage;


import * as React from "react";
import { FolderRegular } from "@fluentui/react-icons";
import {
  Dropdown,
  Option,
  Input,
  Text,
  makeStyles,
  shorthands,
  tokens,
} from "@fluentui/react-components";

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

interface FolderPageListProps {
  folders: string[];
  folderSearch: string;
  setFolderSearch: (value: string) => void;
  folderTypeFilter: string;
  setFolderTypeFilter: (value: string) => void;
  onFolderSelect: (folder: string) => void;
}

export const FolderPageList: React.FC<FolderPageListProps> = ({
  folders,
  folderSearch,
  setFolderSearch,
  folderTypeFilter,
  setFolderTypeFilter,
  onFolderSelect,
}) => {
  const styles = useStyles();

  return (
    <>
      <div className={styles.searchInputContainer}>
        <Input
          className={styles.searchInput}
          placeholder="Search folders"
          value={folderSearch}
          onChange={(e) => setFolderSearch(e.target.value)}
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

      <Dropdown
        id="doc-type"
        style={{ margin: "5px 0", width: "90%" }}
        placeholder="All documents"
        value={folderTypeFilter}
        onOptionSelect={(_e, data) => {
          if (data.optionValue) setFolderTypeFilter(data.optionValue);
        }}
      >
        <Option value="All documents">All documents</Option>
        <Option value="Reports">Reports</Option>
        <Option value="Contracts">Contracts</Option>
        <Option value="Invoices">Invoices</Option>
        <Option value="Policies">Policies</Option>
      </Dropdown>

      <div className={styles.list}>
        {folders.map((folder) => (
          <div
            key={folder}
            className={styles.listItem}
            onClick={() => onFolderSelect(folder)}
            tabIndex={0}
          >
            <FolderRegular />
            <Text>{folder}</Text>
            <svg
              style={{ position: "fixed", right: "50px" }}
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42L17.59 5H14V3ZM5 5h6V3H5c-1.1 0-2 .9-2 2v14c0 
           1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6h-2v6H5V5Z" />
            </svg>
          </div>
        ))}
      </div>
    </>
  );
};

export default FolderPageList;
