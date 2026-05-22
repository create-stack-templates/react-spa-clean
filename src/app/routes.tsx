import { Routes, Route } from "react-router-dom";
import { Layout } from "@/shared/components/Layout";
import { ExampleList } from "@/features/example";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ExampleList />} />
      </Route>
    </Routes>
  );
}
