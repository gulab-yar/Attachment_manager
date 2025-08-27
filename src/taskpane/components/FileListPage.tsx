// import * as React from "react";
// import {
//   Button,
//   Input,
//   Text,
//   makeStyles,
//   tokens,
//   shorthands,
// } from "@fluentui/react-components";
// import { DocumentPdf24Regular } from "@fluentui/react-icons";

// const useStyles = makeStyles({
//   container: {
//     margin: "16px",
//     maxWidth: "400px",
//     display: "flex",
//     flexDirection: "column",
//     gap: "16px",
//     fontFamily: "Segoe UI, sans-serif",
//   },
//   fileItem: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "8px 12px",
//     borderRadius: "4px",
//     border: `1px solid transparent`,
//     cursor: "pointer",
//     ...shorthands.transition("border", "0.2s"),
//     "&:hover": {
//       backgroundColor: tokens.colorNeutralBackground1Hover,
//     },
//   },
//   bottomNav: {
//     marginTop: "auto",
//     display: "flex",
//     justifyContent: "flex-start",
//   },
// });

// interface FileItem {
//   name: string;
//   type: string;
//   url: string;
// }

// interface Props {
//   folderName: string;
//   files: FileItem[];
//   onBack: () => void;
//   onAttach: (file: FileItem) => void;
//   search: string;
//   setSearch: (val: string) => void;
// }

// const FileListPage: React.FC<Props> = ({
//   folderName,
//   files,
//   onBack,
//   onAttach,
//   search,
//   setSearch,
// }) => {
//   const styles = useStyles();
//   const filtered = files.filter((file) =>
//     file.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className={styles.container}>
//       <Text size={500} weight="semibold">Files in "{folderName}"</Text>

//       <Input
//         placeholder="Search file"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
//         {filtered.map((file) => (
//           <div key={file.name} className={styles.fileItem}>
//             <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//               <DocumentPdf24Regular />
//               <Text>{file.name}</Text>
//             </div>
//             <Button appearance="primary" onClick={() => onAttach(file)}>Attach</Button>
//           </div>
//         ))}
//       </div>

//       <div className={styles.bottomNav}>
//         <Button appearance="secondary" onClick={onBack}>Previous</Button>
//       </div>
//     </div>
//   );
// };

// export default FileListPage;

import * as React from "react";
import { DocumentPdf24Regular, Document24Regular } from "@fluentui/react-icons";
import { Button, Input, Text, makeStyles, shorthands, tokens } from "@fluentui/react-components";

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
  attachButton: {
    marginLeft: "auto",
  },
});

interface FileItem {
  name: string;
  type: "pdf" | "ppt" | string;
}

interface FilePageProps {
  files: FileItem[];
  fileSearch: string;
  setFileSearch: (value: string) => void;
  onAttach: (file: FileItem) => void;
}

const getFileIcon = (type: string) => {
  switch (type) {
    case "pdf":
      return <DocumentPdf24Regular />;
    case "ppt":
      return <Document24Regular />;
    default:
      return null;
  }
};

export const FilePageList: React.FC<FilePageProps> = ({
  files,
  fileSearch,
  setFileSearch,
  onAttach,
}) => {
  const styles = useStyles();

  // Filter files based on search text (case insensitive)
  const filteredFiles = React.useMemo(() => {
    return files.filter((file) =>
      file.name.toLowerCase().includes(fileSearch.toLowerCase())
    );
  }, [files, fileSearch]);

  return (
    <>
      <div className={styles.searchInputContainer}>
        <Input
          className={styles.searchInput}
          placeholder="Search files"
          value={fileSearch}
          onChange={(e) => setFileSearch(e.target.value)}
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
        {filteredFiles.length === 0 && (
          <Text>No files found matching your search.</Text>
        )}
        {filteredFiles.map((file) => (
          <div key={file.name} className={styles.listItem} tabIndex={0}>
            {getFileIcon(file.type)}
            <Text>{file.name}</Text>
            <Button
              className={styles.attachButton}
              appearance="primary"
              onClick={() => onAttach(file)}
            >
              Attach
            </Button>
          </div>
        ))}
      </div>
    </>
  );
};

export default FilePageList;
