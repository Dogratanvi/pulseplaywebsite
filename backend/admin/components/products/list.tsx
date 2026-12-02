import React, { useMemo } from "react";
import Image from "next/image";
import moment from "moment";
import { useRouter } from "next/router";
import Loading from "../Loading/Loading";
import Table from "@components/table/Table";
import { Button } from "@mui/material";
import { useSortProducts } from "@apolloo/actions";
import Edit from "svg/Edit";
import {
  arrayMove,
  SortableContext,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { COLUMNS } from "./Column";
import Drag from "../comman/listView/dragImages";
import ApiLoading from "@components/Loading/ApiLoading";

const Items: React.FC<any> = ({ data, loading }: any) => {
  const [sort, { error: err2, loading: loading3 }] = useSortProducts();

  const productList: any[] = useMemo(() => {
    const list = data?.getAllProducts || data?.getAllProduct || [];
    return [...list].sort((a: any, b: any) => (Number(a?.sort) || 0) - (Number(b?.sort) || 0));
  }, [data]);

  const initialResult = useMemo(() => {
    return productList.map((t: any) => ({
      name: t.id,
      description: t.productName || t.productsName || "",
      img: t.productAvatar || t.productsAvatar || "",
      memberDesignation: "",
    }));
  }, [productList]);

  const [items, setItems] = React.useState(initialResult);

  React.useEffect(() => {
    setItems(initialResult);
  }, [initialResult]);

  async function handleDragEnd(event: any) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setItems((prevItems: any[]) => {
        const oldIndex = prevItems.findIndex((i: any) => i.name === active.id);
        const newIndex = prevItems.findIndex((i: any) => i.name === over.id);

        return arrayMove(prevItems, oldIndex, newIndex);
      });
    }
  }

  const updateOrder = async () => {
    const formatted = items.map((t: any, index: number) => ({
      id: t.name,
      sort: index,
      memberName: t.description,
    }));

    await sort({ variables: { sort: JSON.stringify(formatted) } });
  };

  const router = useRouter();
  const [edit, setEdit] = React.useState(false);

  if (loading) {
    return <Loading />;
  }

  const columns = COLUMNS;
  const tableData = productList;

  return (
    <>
      {loading3 && <ApiLoading />}
      {!edit ? (
        <>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={`https://pulseplaydigital.com/products/`}
          >
            <Button
              style={{
                width: "10rem",
                position: "absolute",
                top: "11.5rem",
                zIndex: 10,
                cursor: "pointer",
                right: "18%",
              }}
            >
              Preview
            </Button>
          </a>
          <Button
            style={{
              width: "10rem",
              position: "absolute",
              top: "11.5rem",
              zIndex: 10,
              cursor: "pointer",
              right: "5%",
            }}
            onClick={() => setEdit(true)}
          >
            Edit Order
            <Edit />
          </Button>
        </>
      ) : (
        <>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={`https://pulseplaydigital.com/products/`}
          >
            <Button
              style={{
                width: "10rem",
                position: "absolute",
                top: "10rem",
                cursor: "pointer",
                right: "18%",
              }}
            >
              Preview
            </Button>
          </a>
          <Button
            style={{
              width: "10rem",
              position: "absolute",
              top: "10rem",
              cursor: "pointer",
              right: "5%",
            }}
            onClick={() => setEdit(false)}
          >
            View List
          </Button>
          <Button
            style={{
              position: "absolute",
              top: "10rem",
              right: "30%",
            }}
            onClick={() => updateOrder()}
          >
            Update
          </Button>
        </>
      )}
      {edit ? (
        <>
          {loading ? null : (
            <Drag
              items={items}
              setItems={setItems}
              handleDragEnd={handleDragEnd}
            />
          )}
        </>
      ) : (
        <Table data={tableData} columns={columns} category={"clients"} />
      )}
    </>
  );
};

export default Items;
