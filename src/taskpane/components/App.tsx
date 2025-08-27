import * as React from "react";
import {Button, Input, Text, makeStyles, shorthands, tokens, Dropdown, Option,} from "@fluentui/react-components";
import {FolderRegular, DocumentPdf24Regular, Document24Regular,} from "@fluentui/react-icons";

const useStyles = makeStyles({
  container: {
    margin: "16px",
    maxWidth: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "0",
    fontFamily: "Segoe UI, sans-serif",
    minHeight: "400px",
    position: "relative",
  },
  link: {
    color: "#0b64c9",
    fontSize: "14px",
    margin: "5px 0",
    fontWeight: 500,
    cursor: "pointer",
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
  attachButton: {
    marginLeft: "auto",
  },
  backButtonContainer: {
    position: "absolute",
    bottom: "16px",
    left: "16px",
  },
  backButton: {
    cursor: "pointer",
    border: "none",
    position: "fixed",
    bottom: "10px",
    backgroundColor: "transparent",
    color: "#0b64c9",
    fontWeight: "600",
    fontSize: "14px",
  },
});

const libraries = [
  "D0 - Contracts and Invoices",
  "D1 - Contract Management APAC",
  "HR Policies and Recruitment - D0",
];

const foldersByLibrary: Record<string, string[]> = {
  "D0 - Contracts and Invoices": [
    "Material invoice summary",
    "Accounts Bob",
    "Annual report",
    "Contract HR manager",
  ],
  "D1 - Contract Management APAC": [
    "APAC Contracts",
    "Legal docs",
    "Reports",
    "Invoices",
  ],
  "HR Policies and Recruitment - D0": [
    "Policies 2023",
    "Recruitment files",
    "Training material",
    "Annual reports",
  ],
};

const folderTypeMap: Record<string, string> = {
  Reports: "Reports",
  "Annual report": "Reports",
  "Annual reports": "Reports",
  "Contract HR manager": "Contracts",
  "APAC Contracts": "Contracts",
  "Legal docs": "Contracts",
  "Material invoice summary": "Invoices",
  "Accounts Bob": "Invoices",
  Invoices: "Invoices",
  "Policies 2023": "Policies",
  "Recruitment files": "Policies",
  "Training material": "Policies",
};

interface FileItem {
  name: string;
  type: "pdf" | "ppt" | string;
}

const filesByFolder: Record<string, FileItem[]> = {
  "Annual report": [
    { name: "Annual_report.pdf", type: "pdf" },
    { name: "Annual_Present.pptx", type: "ppt" },
    { name: "Annual_Summary.docx", type: "pdf" },
  ],
  "Annual reports": [
    { name: "Annual_Report_2023.pdf", type: "pdf" },
    { name: "Annual_Report_2023.pdf", type: "pdf" },
    { name: "Annual_Report_2023.pdf", type: "pdf" },
  ],
  "Material invoice summary": [
    { name: "Material_Jan.pdf", type: "pdf" },
    { name: "Material_Feb.pdf", type: "pdf" },
    { name: "Material_Mar.pdf", type: "pdf" },
  ],
  "Accounts Bob": [
    { name: "Bob_Invoice_May.pdf", type: "pdf" },
    { name: "Bob_Invoice_Jun.pdf", type: "pdf" },
    { name: "Bob_Invoice_Jul.pdf", type: "pdf" },
  ],
  "Contract HR manager": [
    { name: "Contract_Overview.pdf", type: "pdf" },
    { name: "HR_Contract_April.pdf", type: "pdf" },
    { name: "HR_Manager_Terms.pdf", type: "pdf" },
  ],
  "APAC Contracts": [
    { name: "APAC_Contract_Jan.pdf", type: "pdf" },
    { name: "APAC_Contract_Feb.pdf", type: "pdf" },
    { name: "APAC_Contract_Mar.pdf", type: "pdf" },
  ],
  "Legal docs": [
    { name: "NDA_Agreement.pdf", type: "pdf" },
    { name: "Terms_Conditions.pdf", type: "pdf" },
    { name: "Privacy_Policy.pdf", type: "pdf" },
  ],
  Reports: [
    { name: "Q1_Financial_Report.pdf", type: "pdf" },
    { name: "Q2_Financial_Report.pdf", type: "pdf" },
    { name: "Q3_Financial_Report.pdf", type: "pdf" },
  ],
  Invoices: [
    { name: "Invoice_2025_001.pdf", type: "pdf" },
    { name: "Invoice_2025_002.pdf", type: "pdf" },
    { name: "Invoice_2025_003.pdf", type: "pdf" },
  ],
  "Policies 2023": [
    { name: "HR_Policies_2023.pdf", type: "pdf" },
    { name: "Workplace_Rules.pdf", type: "pdf" },
    { name: "Leave_Policy_2023.pdf", type: "pdf" },
  ],
  "Recruitment files": [
    { name: "HR_Interview_Schedule.pdf", type: "pdf" },
    { name: "Recruitment_Process.pdf", type: "pdf" },
    { name: "Job_Descriptions.docx", type: "pdf" },
  ],
  "Training material": [
    { name: "Onboarding_Guide.pdf", type: "pdf" },
    { name: "Safety_Training_2025.mp4", type: "pdf" },
    { name: "Code_of_Conduct_2025.pdf", type: "pdf" },
  ],
};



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

export const App: React.FC = () => {
  const styles = useStyles();

  const [page, setPage] = React.useState<"library" | "folder" | "file">("library");
  const [selectedLibrary, setSelectedLibrary] = React.useState<string | null>(null);
  const [selectedFolder, setSelectedFolder] = React.useState<string | null>(null);
  const [librarySearch, setLibrarySearch] = React.useState("");
  const [folderSearch, setFolderSearch] = React.useState("");
  const [fileSearch, setFileSearch] = React.useState("");
  const [folderTypeFilter, setFolderTypeFilter] = React.useState<string>("All documents");

  const filteredLibraries = libraries.filter((lib) =>
    lib.toLowerCase().includes(librarySearch.toLowerCase()),
  );

  const filteredFolders = selectedLibrary
    ? foldersByLibrary[selectedLibrary]
      .filter((folder) => folder.toLowerCase().includes(folderSearch.toLowerCase()))
      .filter((folder) =>
        folderTypeFilter === "All documents"
          ? true
          : folderTypeMap[folder] === folderTypeFilter,
      )
    : [];

  const filteredFiles = selectedFolder
    ? (filesByFolder[selectedFolder] || []).filter((file) =>
      file.name.toLowerCase().includes(fileSearch.toLowerCase()),
    )
    : [];

  const handleLibrarySelect = (lib: string) => {
    setSelectedLibrary(lib);
    setPage("folder");
    setFolderTypeFilter("All documents");
    setFolderSearch("");
  };

  const handleFolderSelect = (folder: string) => {
    setSelectedFolder(folder);
    setPage("file");
    setFileSearch("");
  };

  const handleBack = () => {
    if (page === "file") {
      setPage("folder");
      setSelectedFolder(null);
    } else if (page === "folder") {
      setPage("library");
      setSelectedLibrary(null);
    }
  };

  // ✅ Updated: Attach file to email
  const handleAttach = (file: FileItem) => {
    const dummyBase64 =
      "iVBORw0KGgoAAAANSUhEUgAAAAUA" +
      "AAAFCAYAAACNbyblAAAAHElEQVQI12P4" +
      "//8/w38GIAXDIBKE0DHxgljNBAAO" +
      "9TXL0Y4OHwAAAABJRU5ErkJggg=="; // Tiny PNG

    if (
      window.Office &&
      Office.context &&
      Office.context.mailbox &&
      Office.context.mailbox.item
    ) {
      Office.context.mailbox.item.addFileAttachmentFromBase64Async(
        dummyBase64,
        file.name,
        (result) => {
          if (result.status === Office.AsyncResultStatus.Succeeded) {
            console.log(` File "${file.name}" attached successfully.`);
          } else {
            console.error(`❌ Failed to attach: ${result.error.message}`);
          }
        }
      );
    }
  };

  return (
    <div className={styles.container}>
      <h3>Attach files from AODocs</h3>

      <Text as="h2" style={{ color: "#1c81bbff" }} weight="semibold">
        {page === "library" ? "Select library" : "Select documents"}
      </Text>

      {page === "library" && (
        <div className={styles.searchInputContainer} style={{ display: "flex", alignItems: "center" }}>
          <Input
            className={styles.searchInput}
            placeholder="Search libraries"
            value={librarySearch}
            onChange={(e) => setLibrarySearch(e.target.value)}
          />
          <span style={{ backgroundColor: "#097be6ff", padding: "5px 7px 3px" }}>
            <svg style={{}} xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" /></svg>
          </span>
        </div>
      )}

      {page === "folder" && (
        <>
          <div className={styles.searchInputContainer}>
            <Input
              className={styles.searchInput}
              placeholder="Search folders"
              value={folderSearch}
              onChange={(e) => setFolderSearch(e.target.value)}
            />
            <span style={{ backgroundColor: "#097be6ff", padding: "5px 7px 3px" }}>
              <svg style={{}} xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" /></svg>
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
        </>
      )}

      {page === "file" && (
        <div className={styles.searchInputContainer}>
          <Input
            className={styles.searchInput}
            placeholder="Search files"
            value={fileSearch}
            onChange={(e) => setFileSearch(e.target.value)}
          />
          <span style={{ backgroundColor: "#097be6ff", padding: "5px 7px 3px" }}>
            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" /></svg>
          </span>
        </div>
      )}

      <div className={styles.list}>
        {page === "library" &&
          filteredLibraries.map((lib) => (
            <div
              key={lib}
              className={styles.listItem}
              onClick={() => handleLibrarySelect(lib)}
              tabIndex={0}
            >
              <FolderRegular />
              <Text>{lib}</Text>
            </div>
          ))}

        {page === "folder" &&
          filteredFolders.map((folder) => (
            <div
              key={folder}
              className={styles.listItem}
              onClick={() => handleFolderSelect(folder)}
              tabIndex={0}
            >
              <FolderRegular />
              <Text>{folder}</Text>
              <svg style={{position:"fixed", right:"50px"}} xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor"
                viewBox="0 0 24 24">
                <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42L17.59 5H14V3ZM5 5h6V3H5c-1.1 0-2 .9-2 2v14c0 
           1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6h-2v6H5V5Z"/>
              </svg>


            </div>
          ))}

        {page === "file" &&
          filteredFiles.map((file) => (
            <div
              key={file.name}
              className={styles.listItem}
              onClick={() => handleAttach(file)}
              tabIndex={0}
            >
              {getFileIcon(file.type)}
              <Text>{file.name}</Text>
              <Button
                appearance="primary"
                size="small"
                className={styles.attachButton}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAttach(file);
                }}
              >
                Attach
              </Button>
            </div>
          ))}
      </div>

      {page !== "library" && (
        <div className={styles.backButtonContainer}>
          <button type="button" className={styles.backButton} onClick={handleBack}>
            Previous
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
