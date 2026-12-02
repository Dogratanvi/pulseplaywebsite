import ImageLayout from "@Image";
import moment from "moment";
import Link from "next/link";

export const COLUMNS = [
  {
    Header: "Product Avatar",
    accessor: "productAvatar",
    sticky: "left",
    Cell: ({ value, row }: any) => {
      const src = value || row?.original?.productsAvatar;
      return (
        <div className="wrapper">
          {src ? (
            <ImageLayout src={src} objectFit="contain" alt="logo" />
          ) : null}
        </div>
      );
    },
  },
  {
    Header: "Product Cover",
    accessor: "productCover",
    sticky: "left",
    Cell: ({ value, row }: any) => {
      const src = value || row?.original?.productsCover;
      return (
        <div className="wrapper">
          {src ? (
            <ImageLayout src={src} objectFit="contain" alt="cover" />
          ) : null}
        </div>
      );
    },
  },
  {
    Header: "Icon",
    accessor: "svg",
    sticky: "left",
    Cell: ({ value }: any) => {
      return (
        <div className="wrapper">
          <div dangerouslySetInnerHTML={{ __html: value }} />
        </div>
      );
    },
  },
  {
    Header: "Product Name",
    accessor: "productName",
    Cell: ({ value, row }: any) => {
      const name = value || row?.original?.productsName || "";
      return (
        <>
          <p dangerouslySetInnerHTML={{ __html: name }}></p>
        </>
      );
    },
  },
  {
    Header: "Created At",
    accessor: "createdAt",
    Cell: ({ value }: any) => {
      return moment(value).format("ll");
    },
  },
  {
    Header: "Action",
    accessor: "id",
    Cell: ({ value }: any) => {
      return (
        <>
          <Link href={`/products/${value}`}>
            <button className="edit">Edit</button>
          </Link>
        </>
      );
    },
  },
  {
    Header: "Seo",
    accessor: "_id",
    Cell: (value: any) => {
      const name =
        value.row.original.productName ||
        value.row.original.productsName ||
        "";
      return (
        <>
          <Link
            href={`/products/seo/${value.row.original.id}?set=${name}`}
          >
            <button className="seo">Manage Seo</button>
          </Link>
        </>
      );
    },
  },
  {
    Header: "Preview",
    accessor: "slug",
    Cell: ({ value }: any) => {
      return (
        <>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={`https://pulseplaydigital.com/products/${value}`}
          >
            <button>Preview</button>
          </a>
        </>
      );
    },
  },
  {
    Header: "Status",
    accessor: "status",
    Cell: ({ value }: any) => {
      return (
        <>
          {value ? (
            <button id="active">Active</button>
          ) : (
            <button id="non">inActive</button>
          )}
        </>
      );
    },
  },
  {
    Header: "Updated At",
    accessor: "updatedAt",
    Cell: ({ value }: any) => {
      return <> {value && moment(value).fromNow()} </>;
    },
  },
  {
    Header: "Last Upadte",
    accessor: "updatedBy",
    Cell: ({ value }: any) => {
      return <>{value?.member?.memberName}</>;
    },
  },
];
