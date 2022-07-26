<?php

namespace App\Shareds;

use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder as EloquentBuilder;
use Illuminate\Database\Query\Builder as QueryBuilder;

class PaginatedMeta {
    public function __construct(
        public int $page,
        public int $perPage,
        public int $total,
        public int $totalPage,
    ) {}
}

class Paginator
{
    public array $items;
    public PaginatedMeta $meta;

    public function __construct($items, $meta)
    {
        $this->items = $items;
        $this->meta = $meta;
    }

    public static function fromPaginator(LengthAwarePaginator $paginator): self
    {
        return new self(
            $paginator->items(),
            new PaginatedMeta(
                $paginator->currentPage(),
                $paginator->perPage(),
                $paginator->total(),
                $paginator->lastPage()
            ),
        );
    }

    public static function paginate(EloquentBuilder|QueryBuilder $query, ?int $page = 1, ?int $perPage = 10)
    {
        $perPage = $perPage ?? 10;
        $data = $query->paginate($perPage, ['*'], 'page', $page);
        return self::fromPaginator($data);
    }
}
