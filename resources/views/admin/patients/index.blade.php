@extends('layouts.admin')
@section('content')
<div class="d-flex justify-content-between mb-3">
  <h3>Patients</h3>
  <a href="{{ route('admin.patients.create') }}" class="btn btn-success">New Patient</a>
</div>
<table class="table table-bordered">
  <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr></thead>
  <tbody>
    @foreach($list as $p)
    <tr>
      <td>{{ $p->id }}</td>
      <td>{{ $p->name }}</td>
      <td>{{ $p->email }}</td>
      <td>{{ $p->phone }}</td>
      <td>
        <a href="{{ route('admin.patients.edit',$p->id) }}" class="btn btn-sm btn-primary">Edit</a>
        <form method="POST" action="{{ route('admin.patients.destroy',$p->id) }}" style="display:inline">@csrf @method('DELETE')<button class="btn btn-sm btn-danger">Delete</button></form>
      </td>
    </tr>
    @endforeach
  </tbody>
</table>
{{ $list->links() }}
@endsection
