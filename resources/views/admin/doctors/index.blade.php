@extends('layouts.admin')
@section('content')
<div class="d-flex justify-content-between mb-3">
  <h3>Doctors</h3>
  <a href="{{ route('admin.doctors.create') }}" class="btn btn-success">New Doctor</a>
</div>
<table class="table table-bordered">
  <thead><tr><th>ID</th><th>Name</th><th>Specialization</th><th>Email</th><th>Actions</th></tr></thead>
  <tbody>
    @foreach($list as $d)
    <tr><td>{{ $d->id }}</td><td>{{ $d->name }}</td><td>{{ $d->specialization }}</td><td>{{ $d->email }}</td>
    <td>
      <a href="{{ route('admin.doctors.edit',$d->id) }}" class="btn btn-sm btn-primary">Edit</a>
      <form method="POST" action="{{ route('admin.doctors.destroy',$d->id) }}" style="display:inline">@csrf @method('DELETE')<button class="btn btn-sm btn-danger">Delete</button></form>
    </td></tr>
    @endforeach
  </tbody>
</table>
{{ $list->links() }}
@endsection
