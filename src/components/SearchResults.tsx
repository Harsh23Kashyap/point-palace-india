
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search } from "lucide-react";

interface SearchResultsProps {
  query: string;
  onBack: () => void;
}

const SearchResults = ({ query, onBack }: SearchResultsProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div className="flex items-center gap-2">
            <Search className="h-5 w-5 text-gray-500" />
            <h1 className="text-2xl font-bold">Search Results for "{query}"</h1>
          </div>
        </div>
        
        <div className="text-center py-12">
          <Search className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold text-gray-600 mb-2">No results found</h2>
          <p className="text-gray-500">Try searching for different keywords or browse our categories.</p>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
