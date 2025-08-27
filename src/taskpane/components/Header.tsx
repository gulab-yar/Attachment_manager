import * as React from "react";
import {
  Button,
  Input,
  Text,
  makeStyles,
  shorthands,
  tokens,
} from "@fluentui/react-components";
import { FolderRegular, OpenRegular } from "@fluentui/react-icons";

const useStyles = makeStyles({
  container: {
    margin: "16px",
    maxWidth: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    fontFamily: "Segoe UI, sans-serif",
  },
  link: {
    color: "#0b64c9",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
  },
  libraryList: {
    display: "flex",
    marginTop: "15px",
    flexDirection: "column",
    gap: "15px",
  },
  libraryItem: {
    display: "flex",
    flexDirection: "column",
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
      outline: "",
    },
  },
  selectedItem: {
    outline: `2px solid red`,
  },
  documentList: {
    marginTop: "10px",
    marginLeft: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  documentItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #eee",
    paddingBottom: "5px",
  },
});

const libraries = [
  "D0 - Contracts and Invoices",
  "D1 - Contract Management APAC",
  "HR Policies and Recruitment - D0",
];

// Dummy folders/documents for each library
const documentsMap: Record<string, string[]> = {
  "D0 - Contracts and Invoices": [
    "Invoice summary",
    "Payment receipts",
    "Billing report",
    "Contracts 2024",
    "Audit report",
  ],
  "D1 - Contract Management APAC": [
    "APAC Master Agreement",
    "Partner Contracts",
    "Review Notes",
    "Legal Drafts",
    "Sign-off Sheet",
  ],
  "HR Policies and Recruitment - D0": [
    "Annual report",
    "Accounts Bob",
    "Contract HR manager",
    "Job Offers",
    "Policy Documents",
  ],
};

const Header: React.FC = () => {
  const styles = useStyles();
  const [openedLibrary, setOpenedLibrary] = React.useState<string | null>(null);

  const handleLibraryClick = (lib: string) => {
    setOpenedLibrary(prev => (prev === lib ? null : lib)); // toggle open/close
  };

  return (
    <div className={styles.container}>
      <Text size={500} weight="semibold">
        Attach files from AODocs
      </Text>

      <Text className={styles.link}>Select library</Text>
      <div
        style={{
          display: "flex",
          border: "1px solid gray",
          borderRadius: "5px",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Input
          type="text"
          placeholder="Search library"
          style={{ border: "none", outline: "none", width: "300px" }}
        />
        <Button
          style={{ padding: "7px", minWidth: "40px", borderLeft: "1px solid" }}
          appearance="primary"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="20px"
            viewBox="0 -960 960 960"
            width="20px"
            fill="#e3e3e3"
          >
            <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
          </svg>
        </Button>
      </div>

      <div className={styles.libraryList}>
        {libraries.map((lib) => (
          <div
            key={lib}
            className={`${styles.libraryItem} ${openedLibrary === lib ? styles.selectedItem : ""}`}
            onClick={() => handleLibraryClick(lib)}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <FolderRegular />
              <Text>{lib}</Text>
            </div>

            {/* Show documents only if this library is opened */}
            {openedLibrary === lib && (
              <div className={styles.documentList}>
                {documentsMap[lib]?.map((doc, index) => (
                  <div key={index} className={styles.documentItem}>
                    <Text>{doc}</Text>
                    <OpenRegular />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Header;

